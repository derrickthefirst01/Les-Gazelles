import React from 'react';
import ReactDOM from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import SiteLayout from '../components/layout/SiteLayout';
import '../index.css';

export function mount(node) {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      {node}
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#0F355F',
            color: '#FFFFFF',
            fontSize: '14px',
            borderRadius: '12px',
            padding: '12px 18px',
          },
          success: { iconTheme: { primary: '#27A875', secondary: '#FFFFFF' } },
          error: { iconTheme: { primary: '#F4A62A', secondary: '#0F355F' } },
        }}
      />
    </React.StrictMode>
  );
}

export function mountPublic(Page) {
  mount(
    <SiteLayout>
      <Page />
    </SiteLayout>
  );
}
