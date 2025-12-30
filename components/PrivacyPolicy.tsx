
import React from 'react';
import { AppSettings } from '../types';

const PrivacyPolicy: React.FC<{ settings: AppSettings }> = ({ settings }) => {
  return (
    <div className="min-h-screen bg-white p-8 md:p-20 text-slate-800 leading-relaxed max-w-4xl mx-auto border-x border-slate-100 shadow-sm">
      <h1 className="text-3xl font-bold mb-8 text-slate-900 border-b pb-4">Privacy Policy for TelePin Sync Master</h1>
      
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4">1. Introduction</h2>
        <p>TelePin Sync Master ("we", "our", or "Application") is a professional content management tool designed for organizations and individuals to synchronize creative content between Telegram and Pinterest.</p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4">2. Information Collection</h2>
        <p>Our application interacts with the following services:</p>
        <ul className="list-disc ml-6 mt-2 space-y-2">
          <li><b>Pinterest API:</b> We collect and use OAuth tokens to upload pins to your boards.</li>
          <li><b>Telegram API:</b> We access media from the channel <b>{settings.channelUsername || 'managed by user'}</b> to facilitate transfers.</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4">3. Data Usage</h2>
        <p>The collected data (access tokens) is stored locally within your browser's session or provided through secure environment variables. We do not transmit this data to any third-party servers other than the official Pinterest and Telegram API endpoints.</p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4">4. Content Ownership</h2>
        <p>TelePin Sync Master does not claim ownership of any content synchronized through the app. Users are responsible for ensuring they have the rights to publish the content they sync to Pinterest.</p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4">5. Contact and Organization</h2>
        <p>This application is operated by TelePin Sync Master. For privacy inquiries, please refer to the project documentation on our official hosting platform.</p>
      </section>

      <footer className="mt-12 pt-8 border-t text-sm text-slate-500">
        Last updated: {new Date().toLocaleDateString()}
      </footer>
    </div>
  );
};

export default PrivacyPolicy;
