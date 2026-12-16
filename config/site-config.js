/* =========================================================
   Pescadería El Marino — Configuración central
   Actualiza aquí la pizarra del día, precios y disponibilidad.
   ========================================================= */
window.siteConfig = {
    businessName: 'Pescadería El Marino',
    tagline: 'Del muelle directo a tu mesa.',

    /* ---------- Contacto ---------- */
    phone: '51945625991',
    phoneDisplay: '+51 945 625 991',
    whatsapp: '51945625991',
    email: 'pedidos@elmarino.pe',
    address: 'Mercado San Camilo, puesto 38',
    city: 'Arequipa, Perú',
    currency: 'S/',

    schedule: [
        ['Lunes a sábado', '6:00 a.m. – 3:00 p.m.'],
        ['Domingos', '6:00 a.m. – 1:00 p.m.']
    ],
    openingHours: {
        timezone: 'America/Lima',
        days: {
            0: ['06:00', '13:00'],
            1: ['06:00', '15:00'], 2: ['06:00', '15:00'], 3: ['06:00', '15:00'],
            4: ['06:00', '15:00'], 5: ['06:00', '15:00'], 6: ['06:00', '15:00']
        }
    },
    arrivalTime: '5:30 a.m.',       // Hora a la que llegó la pesca hoy
    deliveryNote: 'Delivery en Arequipa de 9 a.m. a 2 p.m.',

    social: {
        facebook: 'https://facebook.com/',
        instagram: 'https://instagram.com/',
        tiktok: ''
    },

    /* ---------- Pizarra del día ----------
       status: 'ok' (disponible) | 'low' (quedan pocos) | 'out' (agotado)
       icon: fish | flat | filet | shrimp | mussel | squid | mix
       photo: foto del producto en assets/img/productos/ (opcional; si falta se usa el icono SVG)
       preps: cómo se puede preparar el pedido */
    catch: [
        { name: 'Corvina', unit: 'kg', price: 32, status: 'ok', icon: 'fish', color: '#b8c6cf', photo: 'assets/img/productos/corvina.jpg', preps: ['Entero', 'Fileteado', 'Para cebiche', 'Para sudado'] },
        { name: 'Bonito', unit: 'kg', price: 14, status: 'ok', icon: 'fish', color: '#5c7f9c', photo: 'assets/img/productos/bonito.jpg', preps: ['Entero', 'Fileteado', 'Para cebiche', 'Para sudado'] },
        { name: 'Lenguado', unit: 'kg', price: 48, status: 'low', icon: 'flat', color: '#c9b393', photo: 'assets/img/productos/lenguado.jpg', preps: ['Entero', 'Fileteado', 'Para cebiche'] },
        { name: 'Jurel', unit: 'kg', price: 10, status: 'low', icon: 'fish', color: '#7d97a8', photo: 'assets/img/productos/jurel.jpg', preps: ['Entero', 'Para frito', 'Para sudado'] },
        { name: 'Filete de salmón', unit: 'kg', price: 65, status: 'ok', icon: 'filet', color: '#ff9b7a', photo: 'assets/img/productos/salmon.jpg', preps: ['En lomo', 'En cubos'] },
        { name: 'Langostinos grandes', unit: 'kg', price: 45, status: 'ok', icon: 'shrimp', color: '#ff8a65', photo: 'assets/img/productos/langostinos.jpg', preps: ['Con cáscara', 'Pelados'] },
        { name: 'Choros', unit: 'docena', price: 12, status: 'ok', icon: 'mussel', color: '#2f3b52', photo: 'assets/img/productos/choros.jpg', preps: ['Enteros', 'Limpios'] },
        { name: 'Pota limpia', unit: 'kg', price: 18, status: 'out', icon: 'squid', color: '#e8c7b5', photo: 'assets/img/productos/pota.jpg', preps: ['En anillos', 'En tiras'] },
        { name: 'Mix para cebiche', unit: 'kg', price: 28, status: 'ok', icon: 'mix', color: '#ffb199', photo: 'assets/img/productos/mix-cebiche.jpg', preps: ['Listo para preparar'] }
    ],

    /* ---------- Guía: qué pescado para cada plato ---------- */
    guide: [
        { dish: 'Cebiche', photo: 'assets/img/platos/cebiche.webp', tip: 'Carne firme y fresquísima.', fish: 'Corvina, lenguado, bonito' },
        { dish: 'Sudado', photo: 'assets/img/platos/sudado.webp', tip: 'Trozos que no se deshagan.', fish: 'Corvina, bonito, jurel' },
        { dish: 'Frito', photo: 'assets/img/platos/frito.webp', tip: 'Entero o en filete, bien seco.', fish: 'Jurel, corvina' },
        { dish: 'Al horno', photo: 'assets/img/platos/horno.webp', tip: 'Grasa natural, queda jugoso.', fish: 'Salmón, bonito' }
    ],

    /* ---------- Mensajes de WhatsApp ---------- */
    messages: {
        general: 'Hola, quisiera saber qué pescado llegó hoy.',
        order: 'Hola, quiero hacer este pedido en Pescadería El Marino:'
    }
};
