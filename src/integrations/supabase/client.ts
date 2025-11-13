// src/integrations/supabase/client.ts

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase credentials. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local'
  )
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    flowType: 'pkce',
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
})

// Type definitions for database
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string | null
          phone_number: string | null
          role: 'resident' | 'rwa_admin' | 'builder' | 'vendor' | 'super_admin'
          society_id: string
          is_verified: boolean
          profile_image_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['users']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['users']['Row']>
      }
      activities: {
        Row: {
          id: string
          society_id: string
          title: string
          description: string | null
          status: 'planned' | 'in_progress' | 'completed' | 'delayed' | 'cancelled'
          activity_type: 'rwa' | 'builder' | 'vendor' | 'resident'
          assigned_to: string | null
          expected_completion_date: string | null
          actual_completion_date: string | null
          area: string | null
          priority: string
          budget: number | null
          actual_cost: number | null
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['activities']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['activities']['Row']>
      }
      comments: {
        Row: {
          id: string
          activity_id: string
          author_id: string
          content: string
          is_flagged: boolean
          flag_reason: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['comments']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['comments']['Row']>
      }
      activity_photos: {
        Row: {
          id: string
          activity_id: string
          uploaded_by: string
          photo_url: string
          photo_type: 'before' | 'during' | 'after' | 'general'
          description: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['activity_photos']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['activity_photos']['Row']>
      }
      important_contacts: {
        Row: {
          id: string
          society_id: string
          contact_type: 'emergency' | 'rwa_admin' | 'builder_contact' | 'vendor_contact' | 'utility'
          name: string
          phone_number: string
          email: string | null
          description: string | null
          is_active: boolean
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['important_contacts']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['important_contacts']['Row']>
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          activity_id: string | null
          title: string
          message: string
          notification_type: 'status_update' | 'new_comment' | 'mention' | 'deadline_alert' | 'system'
          is_read: boolean
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['notifications']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['notifications']['Row']>
      }
      performance_metrics: {
        Row: {
          id: string
          society_id: string
          metric_date: string
          total_activities: number
          completed_on_time: number
          delayed_activities: number
          vendor_id: string | null
          rating: number | null
          notes: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['performance_metrics']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['performance_metrics']['Row']>
      }
      activity_history: {
        Row: {
          id: string
          activity_id: string
          field_changed: string
          old_value: string | null
          new_value: string | null
          changed_by: string
          change_reason: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['activity_history']['Row'], 'id' | 'created_at'>
        Update: never
      }
    }
  }
}

// Helper function to handle API errors
export const handleError = (error: any): string => {
  console.error('Supabase Error:', error)
  
  if (error.status === 401) {
    return 'Unauthorized. Please log in.'
  }
  if (error.status === 403) {
    return 'You do not have permission to perform this action.'
  }
  if (error.status === 404) {
    return 'The requested resource was not found.'
  }
  if (error.status === 409) {
    return 'This resource already exists.'
  }
  if (error.status === 429) {
    return 'Too many requests. Please try again later.'
  }
  
  return error.message || 'An unexpected error occurred'
}

// Real-time subscription manager
export class RealtimeManager {
  private channels: Map<string, any> = new Map()

  subscribe(
    tableName: string,
    callback: (payload: any) => void,
    filter?: string
  ) {
    const channelName = `${tableName}:${filter || 'all'}`
    
    if (this.channels.has(channelName)) {
      return
    }

    const channel = supabase
      .channel(channelName)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: tableName,
          ...(filter && { filter }),
        },
        callback
      )
      .subscribe((status) => {
        console.log(`Subscription status for ${channelName}: ${status}`)
      })

    this.channels.set(channelName, channel)
  }

  unsubscribe(tableName: string, filter?: string) {
    const channelName = `${tableName}:${filter || 'all'}`
    const channel = this.channels.get(channelName)
    
    if (channel) {
      supabase.removeChannel(channel)
      this.channels.delete(channelName)
    }
  }

  unsubscribeAll() {
    this.channels.forEach((channel) => {
      supabase.removeChannel(channel)
    })
    this.channels.clear()
  }
}

export const realtimeManager = new RealtimeManager()

// API service functions
export const activityService = {
  // Get all activities for a society
  async getActivities(societyId: string, filters?: {
    status?: string
    type?: string
    priority?: string
  }) {
    let query = supabase
      .from('activities')
      .select('*')
      .eq('society_id', societyId)

    if (filters?.status) query = query.eq('status', filters.status)
    if (filters?.type) query = query.eq('activity_type', filters.type)
    if (filters?.priority) query = query.eq('priority', filters.priority)

    const { data, error } = await query.order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  // Get single activity
  async getActivity(activityId: string) {
    const { data, error } = await supabase
      .from('activities')
      .select('*')
      .eq('id', activityId)
      .single()

    if (error) throw error
    return data
  },

  // Create activity
  async createActivity(activity: Database['public']['Tables']['activities']['Insert']) {
    const { data, error } = await supabase
      .from('activities')
      .insert([activity])
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Update activity
  async updateActivity(
    activityId: string,
    updates: Database['public']['Tables']['activities']['Update']
  ) {
    const { data, error } = await supabase
      .from('activities')
      .update(updates)
      .eq('id', activityId)
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Delete activity
  async deleteActivity(activityId: string) {
    const { error } = await supabase
      .from('activities')
      .delete()
      .eq('id', activityId)

    if (error) throw error
  },
}

export const commentService = {
  // Get comments for activity
  async getComments(activityId: string) {
    const { data, error } = await supabase
      .from('comments')
      .select('*, author:users(full_name, profile_image_url)')
      .eq('activity_id', activityId)
      .order('created_at', { ascending: true })

    if (error) throw error
    return data
  },

  // Add comment
  async addComment(
    activityId: string,
    authorId: string,
    content: string
  ) {
    const { data, error } = await supabase
      .from('comments')
      .insert([{ activity_id: activityId, author_id: authorId, content }])
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Flag comment
  async flagComment(commentId: string, reason: string) {
    const { error } = await supabase
      .from('comments')
      .update({ is_flagged: true, flag_reason: reason })
      .eq('id', commentId)

    if (error) throw error
  },
}

export const photoService = {
  // Get photos for activity
  async getPhotos(activityId: string) {
    const { data, error } = await supabase
      .from('activity_photos')
      .select('*')
      .eq('activity_id', activityId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data
  },

  // Upload photo
  async uploadPhoto(
    activityId: string,
    file: File,
    photoType: 'before' | 'during' | 'after' | 'general',
    userId: string
  ) {
    const fileName = `${activityId}/${Date.now()}_${file.name}`
    
    // Upload to storage
    const { error: uploadError } = await supabase.storage
      .from('activity-photos')
      .upload(fileName, file)

    if (uploadError) throw uploadError

    // Get public URL
    const {
      data: { publicUrl },
    } = supabase.storage.from('activity-photos').getPublicUrl(fileName)

    // Save photo record
    const { data, error: recordError } = await supabase
      .from('activity_photos')
      .insert([{
        activity_id: activityId,
        uploaded_by: userId,
        photo_url: publicUrl,
        photo_type: photoType,
      }])
      .select()
      .single()

    if (recordError) throw recordError
    return data
  },

  // Delete photo
  async deletePhoto(photoId: string, photoUrl: string) {
    // Delete from storage
    const fileName = photoUrl.split('/').pop()
    if (fileName) {
      await supabase.storage
        .from('activity-photos')
        .remove([`activity-photos/${fileName}`])
    }

    // Delete record
    const { error } = await supabase
      .from('activity_photos')
      .delete()
      .eq('id', photoId)

    if (error) throw error
  },
}

export const contactService = {
  // Get all contacts for society
  async getContacts(societyId: string) {
    const { data, error } = await supabase
      .from('important_contacts')
      .select('*')
      .eq('society_id', societyId)
      .eq('is_active', true)
      .order('contact_type')

    if (error) throw error
    return data
  },

  // Get contacts by type
  async getContactsByType(societyId: string, type: string) {
    const { data, error } = await supabase
      .from('important_contacts')
      .select('*')
      .eq('society_id', societyId)
      .eq('contact_type', type)
      .eq('is_active', true)

    if (error) throw error
    return data
  },
}

export const notificationService = {
  // Get user notifications
  async getNotifications(userId: string, limit = 20) {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit)

    if (error) throw error
    return data
  },

  // Mark notification as read
  async markAsRead(notificationId: string) {
    const { error } = await supabase
      .from('notifications')
      .update({ is_read: true })
      .eq('id', notificationId)

    if (error) throw error
  },

  // Create notification
  async createNotification(
    userId: string,
    title: string,
    message: string,
    type: string,
    activityId?: string
  ) {
    const { error } = await supabase
      .from('notifications')
      .insert([{
        user_id: userId,
        title,
        message,
        notification_type: type,
        activity_id: activityId,
      }])

    if (error) throw error
  },
}
