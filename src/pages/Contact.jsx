import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../translations';
import { Send } from 'lucide-react';

const Contact = () => {
  const { language } = useLanguage();

  return (
    <div >
        Contact
    </div>
  );
};

export default Contact;
