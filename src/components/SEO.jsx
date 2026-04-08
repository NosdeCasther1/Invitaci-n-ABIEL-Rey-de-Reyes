import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function SEO() {
  return (
    <Helmet>
      <title>ABIEL - Aniversario Embajadores de Cristo</title>
      <meta name="description" content="Únete a la celebración del aniversario de Jóvenes Embajadores de Cristo en Iglesia Rey de Reyes. Zaculeu Central, Huehuetenango." />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content="Invitación Aniversario ABIEL" />
      <meta property="og:description" content="Una noche explosiva de adoración y palabra. ¡No te lo pierdas!" />
      <meta property="og:image" content="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:title" content="Invitación Aniversario ABIEL" />
      <meta property="twitter:description" content="Aniversario Embajadores de Cristo - 25 de Abril, 7:00 PM." />
    </Helmet>
  );
}
