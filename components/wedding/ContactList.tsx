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
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {weddingData.contacts.map((contact, index) => (
            <motion.button
              key={index}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => setSelectedContact(contact)}
              className="p-8 bg-wedding-bg rounded-3xl border border-wedding-gold/20 shadow-[0_10px_30px_-15px_rgba(184,153,90,0.1)] hover:shadow-[0_20px_40px_-20px_rgba(184,153,90,0.2)] transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-wedding-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-14 h-14 rounded-full bg-wedding-gold/5 flex items-center justify-center mx-auto mb-4 group-hover:bg-wedding-gold/10 transition-colors border border-wedding-gold/10">
                <Phone className="w-6 h-6 text-wedding-gold group-hover:scale-110 transition-transform" />
              </div>
              <p className="font-serif text-wedding-gold text-lg font-bold tracking-wider">{contact.name}</p>
              <p className="text-[10px] text-wedding-text opacity-50 mt-2 uppercase tracking-widest">{contact.phone}</p>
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
