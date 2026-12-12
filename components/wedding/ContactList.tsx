"use client";

import { useState } from "react";
import { weddingData } from "@/data/wedding";
import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/lib/LanguageContext";

interface Contact {
  name: string;
  phone: string;
}

export const ContactList = () => {
  const { t } = useLanguage();
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  const cleanPhone = (phone: string) => {
    return phone.replace(/[+\-\s]/g, "");
  };

  return (
    <section className="py-20 px-4 bg-white/50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-serif text-wedding-gold mb-12">{t("hubungi")}</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {weddingData.contacts.map((contact, index) => (
            <motion.button
              key={index}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedContact(contact)}
              className="p-6 bg-wedding-bg rounded-2xl border border-wedding-gold/20 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-wedding-gold/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-wedding-gold/20 transition-colors">
                <Phone className="w-5 h-5 text-wedding-gold" />
              </div>
              <p className="font-serif text-wedding-gold text-lg">{contact.name}</p>
              <p className="text-xs text-wedding-text opacity-60 mt-1">{contact.phone}</p>
            </motion.button>
          ))}
        </div>

        <Modal
          isOpen={!!selectedContact}
          onClose={() => setSelectedContact(null)}
          title={`${t("hubungi")} ${selectedContact?.name}`}
        >
          {selectedContact && (
            <div className="space-y-4 pt-4">
              <Button className="w-full flex items-center justify-center gap-2" asChild>
                <a href={`tel:${cleanPhone(selectedContact.phone)}`}>
                  <Phone className="w-4 h-4" />
                  {t("panggil")}
                </a>
              </Button>
              <Button variant="outline" className="w-full flex items-center justify-center gap-2" asChild>
                <a 
                  href={`https://wa.me/${cleanPhone(selectedContact.phone)}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t("whatsapp")}
                </a>
              </Button>
            </div>
          )}
        </Modal>
      </div>
    </section>
  );
};
