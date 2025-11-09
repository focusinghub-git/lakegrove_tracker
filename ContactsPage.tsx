import { useState, useEffect } from 'react';
import { Phone, Mail, Plus, Edit2, Trash2, AlertCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/App';

interface Contact {
  id: string;
  name: string;
  phone_number: string;
  email?: string;
  contact_type: string;
  description?: string;
  is_active: boolean;
}

export const ContactsPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState('all');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newContact, setNewContact] = useState({
    name: '',
    phone_number: '',
    email: '',
    contact_type: 'emergency',
    description: '',
  });

  // Fetch contacts
  useEffect(() => {
    fetchContacts();
  }, [user?.society_id]);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      let query = supabase.from('important_contacts').select('*').eq('society_id', user?.society_id);

      if (selectedType !== 'all') {
        query = query.eq('contact_type', selectedType);
      }

      const { data, error } = await query.order('created_at', { ascending: false });

      if (error) throw error;
      setContacts(data || []);
    } catch (error) {
      console.error('Error fetching contacts:', error);
      toast({
        title: 'Error',
        description: 'Failed to load contacts',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddContact = async () => {
    if (!newContact.name || !newContact.phone_number) {
      toast({
        title: 'Error',
        description: 'Name and phone number are required',
        variant: 'destructive',
      });
      return;
    }

    try {
      const { error } = await supabase.from('important_contacts').insert({
        society_id: user?.society_id,
        name: newContact.name,
        phone_number: newContact.phone_number,
        email: newContact.email || null,
        contact_type: newContact.contact_type,
        description: newContact.description || null,
        created_by: user?.id,
      });

      if (error) throw error;

      toast({
        title: 'Success',
        description: 'Contact added successfully',
      });

      setNewContact({
        name: '',
        phone_number: '',
        email: '',
        contact_type: 'emergency',
        description: '',
      });
      setIsAddOpen(false);
      fetchContacts();
    } catch (error) {
      console.error('Error adding contact:', error);
      toast({
        title: 'Error',
        description: 'Failed to add contact',
        variant: 'destructive',
      });
    }
  };

  const handleDeleteContact = async (id: string) => {
    if (!confirm('Are you sure you want to delete this contact?')) return;

    try {
      const { error } = await supabase.from('important_contacts').delete().eq('id', id);

      if (error) throw error;

      toast({
        title: 'Success',
        description: 'Contact deleted successfully',
      });

      fetchContacts();
    } catch (error) {
      console.error('Error deleting contact:', error);
      toast({
        title: 'Error',
        description: 'Failed to delete contact',
        variant: 'destructive',
      });
    }
  };

  const contactTypes = [
    { value: 'all', label: 'All Contacts' },
    { value: 'emergency', label: '🚨 Emergency' },
    { value: 'rwa_admin', label: '👥 RWA Admin' },
    { value: 'builder_contact', label: '🏗️ Builder' },
    { value: 'vendor_contact', label: '🔧 Vendor' },
    { value: 'utility', label: '💡 Utility' },
  ];

  const groupedContacts = {
    emergency: contacts.filter((c) => c.contact_type === 'emergency'),
    rwa_admin: contacts.filter((c) => c.contact_type === 'rwa_admin'),
    builder_contact: contacts.filter((c) => c.contact_type === 'builder_contact'),
    vendor_contact: contacts.filter((c) => c.contact_type === 'vendor_contact'),
    utility: contacts.filter((c) => c.contact_type === 'utility'),
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Important Contacts</h1>
              <p className="text-muted-foreground mt-2">Quick access to RWA, Builders, Vendors, and Emergency contacts</p>
            </div>
            {user?.role === 'rwa_admin' && (
              <button
                onClick={() => setIsAddOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
              >
                <Plus className="w-4 h-4" />
                Add Contact
              </button>
            )}
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {contactTypes.map((type) => (
            <button
              key={type.value}
              onClick={() => {
                setSelectedType(type.value);
                fetchContacts();
              }}
              className={`px-4 py-2 rounded-lg whitespace-nowrap font-semibold transition ${
                selectedType === type.value
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-foreground hover:bg-muted/80'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>

        {/* Contacts Display */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading contacts...</p>
            </div>
          </div>
        ) : selectedType === 'all' ? (
          // Group view
          <div className="space-y-8">
            {Object.entries(groupedContacts).map(
              ([type, typeContacts]) =>
                typeContacts.length > 0 && (
                  <div key={type}>
                    <h2 className="text-2xl font-bold text-foreground mb-4 capitalize">
                      {type.replace('_', ' ')}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {typeContacts.map((contact) => (
                        <ContactCard
                          key={contact.id}
                          contact={contact}
                          onDelete={handleDeleteContact}
                          canEdit={user?.role === 'rwa_admin'}
                        />
                      ))}
                    </div>
                  </div>
                )
            )}
          </div>
        ) : (
          // Filtered view
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {contacts.map((contact) => (
              <ContactCard
                key={contact.id}
                contact={contact}
                onDelete={handleDeleteContact}
                canEdit={user?.role === 'rwa_admin'}
              />
            ))}
          </div>
        )}

        {contacts.length === 0 && !loading && (
          <div className="text-center py-12">
            <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">No contacts found</p>
          </div>
        )}
      </div>

      {/* Add Contact Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-background rounded-lg shadow-lg max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-foreground mb-4">Add New Contact</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1">Name *</label>
                <input
                  type="text"
                  value={newContact.name}
                  onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Contact name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-1">Phone Number *</label>
                <input
                  type="tel"
                  value={newContact.phone_number}
                  onChange={(e) => setNewContact({ ...newContact, phone_number: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-1">Email</label>
                <input
                  type="email"
                  value={newContact.email}
                  onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-1">Contact Type</label>
                <select
                  value={newContact.contact_type}
                  onChange={(e) => setNewContact({ ...newContact, contact_type: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="emergency">Emergency</option>
                  <option value="rwa_admin">RWA Admin</option>
                  <option value="builder_contact">Builder</option>
                  <option value="vendor_contact">Vendor</option>
                  <option value="utility">Utility</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-1">Description</label>
                <textarea
                  value={newContact.description}
                  onChange={(e) => setNewContact({ ...newContact, description: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Additional notes..."
                  rows={3}
                />
              </div>

              <div className="flex gap-2 pt-4">
                <button
                  onClick={() => setIsAddOpen(false)}
                  className="flex-1 px-4 py-2 border border-border rounded-lg hover:bg-muted transition font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddContact}
                  className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold"
                >
                  Add Contact
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Contact Card Component
const ContactCard = ({
  contact,
  onDelete,
  canEdit,
}: {
  contact: Contact;
  onDelete: (id: string) => void;
  canEdit: boolean;
}) => {
  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      emergency: 'bg-red-100 text-red-800',
      rwa_admin: 'bg-purple-100 text-purple-800',
      builder_contact: 'bg-blue-100 text-blue-800',
      vendor_contact: 'bg-orange-100 text-orange-800',
      utility: 'bg-green-100 text-green-800',
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-lg transition">
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="font-bold text-lg text-foreground">{contact.name}</h3>
        {canEdit && (
          <button
            onClick={() => onDelete(contact.id)}
            className="p-1 text-muted-foreground hover:text-red-500 transition"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex items-center gap-2 mb-2">
        <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${getTypeColor(contact.contact_type)}`}>
          {contact.contact_type.replace('_', ' ').toUpperCase()}
        </span>
      </div>

      <div className="space-y-2">
        <a
          href={`tel:${contact.phone_number}`}
          className="flex items-center gap-2 text-primary hover:underline transition"
        >
          <Phone className="w-4 h-4" />
          <span className="font-semibold">{contact.phone_number}</span>
        </a>

        {contact.email && (
          <a href={`mailto:${contact.email}`} className="flex items-center gap-2 text-primary hover:underline transition">
            <Mail className="w-4 h-4" />
            <span className="font-semibold text-sm break-all">{contact.email}</span>
          </a>
        )}
      </div>

      {contact.description && <p className="text-sm text-muted-foreground mt-2">{contact.description}</p>}
    </div>
  );
};
