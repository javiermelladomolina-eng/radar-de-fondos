const r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" fill="none" role="img" aria-labelledby="rf-simbolo-titulo">
  <title id="rf-simbolo-titulo">Radar de Fondos</title>
  <!-- Estructura en currentColor (hereda el color del texto: tinta en claro, cal en oscuro).
       Barrido en terracota #C0603A: ≥3:1 tanto sobre cal (#F8F5EF) como sobre tinta (#0B1420). -->
  <defs>
    <clipPath id="rf-simbolo-barrido">
      <path d="M24 24 L20.35 3.32 A21 21 0 0 1 38.85 9.15 Z"/>
    </clipPath>
  </defs>

  <!-- Anillos de alcance -->
  <circle cx="24" cy="24" r="14" stroke="currentColor" stroke-opacity="0.28" stroke-width="1"/>
  <circle cx="24" cy="24" r="7" stroke="currentColor" stroke-opacity="0.28" stroke-width="1"/>

  <!-- Silueta territorial abstracta (generalización libre: costa al sur, sierras al norte) -->
  <path d="M9 32 L10.5 25.5 L12 20.5 L15.5 16 L20 14 L24.5 14.5 L29 12 L33 15.5 L38 16.5 L41 21 L40 25.5 L34 26.2 L28.5 25.5 L26 26.5 L23 28.5 L17 30.2 Z"
        fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>

  <!-- Barrido: estela + territorio revelado -->
  <path d="M24 24 L20.35 3.32 A21 21 0 0 1 38.85 9.15 Z" fill="#C0603A" fill-opacity="0.14"/>
  <path d="M9 32 L10.5 25.5 L12 20.5 L15.5 16 L20 14 L24.5 14.5 L29 12 L33 15.5 L38 16.5 L41 21 L40 25.5 L34 26.2 L28.5 25.5 L26 26.5 L23 28.5 L17 30.2 Z"
        fill="#C0603A" fill-opacity="0.45" clip-path="url(#rf-simbolo-barrido)"/>

  <!-- Bisel exterior y marcas cardinales -->
  <circle cx="24" cy="24" r="21" stroke="currentColor" stroke-width="1.75"/>
  <path d="M24 3 V5.5 M45 24 H42.5 M24 45 V42.5 M3 24 H5.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>

  <!-- Haz del radar y detección -->
  <path d="M24 24 L38.85 9.15" stroke="#C0603A" stroke-width="1.75" stroke-linecap="round"/>
  <circle cx="29" cy="16.5" r="3.6" stroke="#C0603A" stroke-opacity="0.6" stroke-width="0.9"/>
  <circle cx="29" cy="16.5" r="1.9" fill="#C0603A"/>
  <circle cx="24" cy="24" r="1.6" fill="currentColor"/>
</svg>
`;export{r as s};
