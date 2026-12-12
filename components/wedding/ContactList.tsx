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
    const digits = phone.replace(/[^0-9]/g, "");

    if (digits.startsWith("60")) return digits;
    if (digits.startsWith("0")) return `60${digits.slice(1)}`;
    return `60${digits}`;
  };

  return (
    <section className="px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl text-center">
        <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-wedding-text/55">Keluarga</p>
        <h2 className="mb-9 text-3xl text-wedding-gold sm:text-4xl">{t("hubungi")}</h2>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
          {weddingData.contacts.map((contact, index) => (
            <motion.button
              key={contact.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedContact(contact)}
              className="group relative overflow-hidden rounded-[1.5rem] border border-wedding-gold/15 bg-white/55 px-3 py-7 shadow-[0_16px_40px_-32px_rgba(129,106,64,0.55)] transition-all hover:border-wedding-gold/30 hover:shadow-[0_20px_44px_-30px_rgba(129,106,64,0.55)] sm:px-5 sm:py-8"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-wedding-gold/15 bg-wedding-gold/[0.07] transition-colors group-hover:bg-wedding-gold/[0.12]">
                <Phone className="h-5 w-5 text-wedding-gold transition-transform group-hover:scale-110" />
              </div>
              <p className="font-serif text-sm font-semibold tracking-[0.08em] text-wedding-gold sm:text-lg">{contact.name}</p>
              <p className="mt-2 text-[0.58rem] uppercase tracking-[0.08em] text-wedding-text/45 sm:text-[0.65rem]">{contact.phone}</p>
            </motion.button>
          ))}
        </div>

        <Modal
          isOpen={!!selectedContact}
          onClose={() => setSelectedContact(null)}
          title={`${t("hubungi")} ${selectedContact?.name ?? ""}`}
        >
          {selectedContact && (
            <div className="space-y-3">
              <Button className="w-full" asChild>
                <a href={`tel:${cleanPhone(selectedContact.phone)}`}>
                  <Phone className="mr-2 h-4 w-4" />
                  {t("panggil")}
                </a>
              </Button>
              <Button variant="outline" className="w-full" asChild>
                <a
                  href={`https://wa.me/${cleanPhone(selectedContact.phone)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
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
