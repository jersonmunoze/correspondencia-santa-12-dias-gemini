import React from "react";

interface IconProps {
  className?: string;
}

/**
 * Ilustración SVG cute de Santa Claus con mejillas sonrosadas y gorro esponjoso.
 */
export function CuteSantaIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Gorro rojo */}
      <path
        d="M14 28C15 15 24 8 34 8C44 8 51 15 52 26L14 28Z"
        fill="#DC2626"
      />
      <path
        d="M46 13C51 13 55 17 55 22C55 24 53 26 51 26"
        stroke="#DC2626"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* Pompón */}
      <circle cx="54" cy="23" r="5" fill="#FFFBEB" />
      {/* Borde blanco del gorro */}
      <rect x="11" y="23" width="42" height="8" rx="4" fill="#FFFBEB" />
      {/* Cara */}
      <circle cx="32" cy="37" r="15" fill="#FDE2C8" />
      {/* Barba suave */}
      <path
        d="M16 37C16 49 23 56 32 56C41 56 48 49 48 37C45 40 41 42 32 42C23 42 19 40 16 37Z"
        fill="#FFFFFF"
      />
      {/* Bigote */}
      <path
        d="M22 41C25 38 29 39 32 41C35 39 39 38 42 41C39 44 35 44 32 42C29 44 25 44 22 41Z"
        fill="#FFFBEB"
      />
      {/* Ojos brillantes */}
      <circle cx="26" cy="34" r="2.2" fill="#292524" />
      <circle cx="38" cy="34" r="2.2" fill="#292524" />
      <circle cx="26.7" cy="33.3" r="0.7" fill="#FFFFFF" />
      <circle cx="38.7" cy="33.3" r="0.7" fill="#FFFFFF" />
      {/* Mejillas rosadas */}
      <ellipse cx="22" cy="38" rx="3" ry="1.8" fill="#FDA4AF" opacity="0.8" />
      <ellipse cx="42" cy="38" rx="3" ry="1.8" fill="#FDA4AF" opacity="0.8" />
      {/* Nariz */}
      <circle cx="32" cy="37.5" r="2.5" fill="#FB7185" />
    </svg>
  );
}

/**
 * Sobre navideño con sello de lacre rojo y hojitas de acebo.
 */
export function CuteEnvelopeIcon({ className = "h-9 w-9" }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Cuerpo del sobre */}
      <rect
        x="8"
        y="16"
        width="48"
        height="34"
        rx="6"
        fill="#FEF3C7"
        stroke="#B45309"
        strokeWidth="2.5"
      />
      {/* Solapa */}
      <path
        d="M10 18L32 35L54 18"
        fill="#FDE68A"
        stroke="#B45309"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Hojitas de acebo */}
      <ellipse
        cx="26"
        cy="34"
        rx="5"
        ry="2.8"
        transform="rotate(-25 26 34)"
        fill="#15803D"
      />
      <ellipse
        cx="38"
        cy="34"
        rx="5"
        ry="2.8"
        transform="rotate(25 38 34)"
        fill="#16A34A"
      />
      {/* Sello de lacre rojo */}
      <circle cx="32" cy="35" r="6.5" fill="#DC2626" />
      <path
        d="M32 38.2C32 38.2 28.5 35.9 28.5 33.9C28.5 32.8 29.3 32 30.3 32C31.1 32 31.7 32.5 32 33.1C32.3 32.5 32.9 32 33.7 32C34.7 32 35.5 32.8 35.5 33.9C35.5 35.9 32 38.2 32 38.2Z"
        fill="#FECACA"
      />
    </svg>
  );
}

/**
 * Elfo cartero cute con gorrito verde, cascabel dorado y carta en mano.
 */
export function CuteElfIcon({ className = "h-12 w-12" }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Orejitas */}
      <path d="M16 32L9 28L14 37Z" fill="#FDE2C8" />
      <path d="M48 32L55 28L50 37Z" fill="#FDE2C8" />
      {/* Gorro verde */}
      <path
        d="M17 27C19 14 27 8 36 9C43 10 47 16 47 26L17 27Z"
        fill="#16A34A"
      />
      {/* Cascabel dorado */}
      <circle cx="48" cy="14" r="4" fill="#FBBF24" />
      {/* Borde rojo del gorro */}
      <rect x="15" y="23" width="34" height="6" rx="3" fill="#DC2626" />
      {/* Carita */}
      <circle cx="32" cy="36" r="13" fill="#FDE2C8" />
      {/* Ojos */}
      <circle cx="27" cy="35" r="2.1" fill="#292524" />
      <circle cx="37" cy="35" r="2.1" fill="#292524" />
      <circle cx="27.6" cy="34.3" r="0.7" fill="#FFFFFF" />
      <circle cx="37.6" cy="34.3" r="0.7" fill="#FFFFFF" />
      {/* Mejillas y sonrisa */}
      <ellipse cx="23" cy="39" rx="2.7" ry="1.6" fill="#FDA4AF" opacity="0.85" />
      <ellipse cx="41" cy="39" rx="2.7" ry="1.6" fill="#FDA4AF" opacity="0.85" />
      <path
        d="M29 40.5C30.5 42.2 33.5 42.2 35 40.5"
        stroke="#78350F"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Mini cartita abajo */}
      <rect
        x="21"
        y="46"
        width="22"
        height="13"
        rx="2.5"
        fill="#FFFBEB"
        stroke="#B45309"
        strokeWidth="1.8"
      />
      <path
        d="M22 47L32 54L42 47"
        stroke="#DC2626"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Rodolfo el reno cute con nariz roja brillante para la estampilla de la postal.
 */
export function CuteReindeerIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Astas */}
      <path
        d="M22 22C19 14 15 11 13 8M18 15L12 16M20 18L24 12"
        stroke="#FDE68A"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M42 22C45 14 49 11 51 8M46 15L52 16M44 18L40 12"
        stroke="#FDE68A"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Orejas */}
      <ellipse cx="16" cy="27" rx="5" ry="3.2" transform="rotate(-25 16 27)" fill="#A16207" />
      <ellipse cx="48" cy="27" rx="5" ry="3.2" transform="rotate(25 48 27)" fill="#A16207" />
      {/* Cabeza */}
      <circle cx="32" cy="36" r="15" fill="#B45309" />
      {/* Hocico claro */}
      <ellipse cx="32" cy="43" rx="9" ry="6.5" fill="#FEF3C7" />
      {/* Ojos */}
      <circle cx="26" cy="32" r="2.2" fill="#1C1917" />
      <circle cx="38" cy="32" r="2.2" fill="#1C1917" />
      <circle cx="26.7" cy="31.3" r="0.7" fill="#FFFFFF" />
      <circle cx="38.7" cy="31.3" r="0.7" fill="#FFFFFF" />
      {/* Mejillas */}
      <ellipse cx="21" cy="36.5" rx="2.6" ry="1.5" fill="#FDA4AF" opacity="0.8" />
      <ellipse cx="43" cy="36.5" rx="2.6" ry="1.5" fill="#FDA4AF" opacity="0.8" />
      {/* Nariz roja brillante */}
      <circle cx="32" cy="40" r="4.2" fill="#EF4444" />
      <circle cx="30.6" cy="38.6" r="1.2" fill="#FECACA" />
    </svg>
  );
}

/**
 * Buzón postal navideño nevado con una cartita asomando.
 */
export function CuteMailboxIcon({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Poste */}
      <rect x="28" y="42" width="8" height="16" rx="2" fill="#92400E" />
      {/* Cuerpo del buzón */}
      <path
        d="M14 26C14 17 21 11 30 11H38C45 11 50 17 50 26V44H14V26Z"
        fill="#DC2626"
      />
      {/* Nieve en el techo */}
      <path
        d="M14 23C14 15 21 10 30 10H38C45 10 50 15 50 22C46 24 42 21 38 23C34 25 29 21 24 23C20 25 17 22 14 23Z"
        fill="#FFFBEB"
      />
      {/* Ranura y carta */}
      <rect x="20" y="28" width="24" height="4" rx="2" fill="#7F1D1D" />
      <rect
        x="24"
        y="25"
        width="16"
        height="10"
        rx="1.5"
        fill="#FEF3C7"
        stroke="#B45309"
        strokeWidth="1.5"
      />
      {/* Banderita dorada */}
      <rect x="48" y="22" width="3" height="13" rx="1.5" fill="#FBBF24" />
      <circle cx="49.5" cy="21" r="3" fill="#FBBF24" />
    </svg>
  );
}

/**
 * Estrella sonriente cute.
 */
export function CuteStarIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 2L14.9 8.1L21.6 9L16.7 13.7L17.9 20.4L12 17.2L6.1 20.4L7.3 13.7L2.4 9L9.1 8.1L12 2Z"
        fill="#FBBF24"
        stroke="#D97706"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="9.8" cy="11.5" r="0.9" fill="#451A03" />
      <circle cx="14.2" cy="11.5" r="0.9" fill="#451A03" />
      <path
        d="M10.5 13.8C11.3 14.6 12.7 14.6 13.5 13.8"
        stroke="#451A03"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Arbolito navideño cute.
 */
export function CuteTreeIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect x="10" y="17" width="4" height="4" rx="1" fill="#92400E" />
      <path d="M12 3L19 12H5L12 3Z" fill="#16A34A" />
      <path d="M12 8L20 18H4L12 8Z" fill="#15803D" />
      <circle cx="12" cy="3" r="1.7" fill="#FBBF24" />
      <circle cx="10" cy="13" r="1.1" fill="#EF4444" />
      <circle cx="14" cy="15.5" r="1.1" fill="#FBBF24" />
    </svg>
  );
}

/**
 * Corazón navideño cálido.
 */
export function CuteHeartIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 20.5C12 20.5 4 14.9 4 9.3C4 6.6 6.1 4.5 8.7 4.5C10.3 4.5 11.4 5.3 12 6.5C12.6 5.3 13.7 4.5 15.3 4.5C17.9 4.5 20 6.6 20 9.3C20 14.9 12 20.5 12 20.5Z"
        fill="#EF4444"
      />
      <circle cx="8.2" cy="8.3" r="1.1" fill="#FECACA" />
    </svg>
  );
}

/**
 * Escena cute de Santa en su trineo tirado por tres renos (Rodolfo adelante).
 */
export function CuteSantaSleighScene({
  className = "h-14 w-56 sm:h-16 sm:w-64",
}: IconProps) {
  return (
    <svg
      viewBox="0 0 260 72"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Estela de estrellitas mágicas */}
      <circle cx="10" cy="42" r="2.2" fill="#FDE68A" opacity="0.7" />
      <circle cx="20" cy="34" r="1.6" fill="#FBBF24" opacity="0.8" />
      <circle cx="28" cy="46" r="2" fill="#FFFBEB" opacity="0.75" />
      <circle cx="38" cy="38" r="1.5" fill="#FDE68A" opacity="0.85" />

      {/* Riendas doradas conectando trineo y renos */}
      <path
        d="M104 42C130 39 162 40 214 38"
        stroke="#FBBF24"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="3 2"
      />

      {/* Regalos en el trineo */}
      <rect x="52" y="25" width="13" height="12" rx="2" fill="#16A34A" />
      <rect x="57" y="25" width="3" height="12" fill="#FBBF24" />
      <rect x="63" y="29" width="11" height="10" rx="2" fill="#F59E0B" />
      <rect x="67" y="29" width="3" height="10" fill="#DC2626" />

      {/* Santa cute en el trineo */}
      <circle cx="84" cy="27" r="7.5" fill="#FDE2C8" />
      <path d="M77 25C77 16 83 12 90 14C93 15 94 19 92 23H77Z" fill="#DC2626" />
      <circle cx="93" cy="18" r="2.6" fill="#FFFBEB" />
      <rect x="75.5" y="22" width="16" height="4" rx="2" fill="#FFFBEB" />
      <path
        d="M77 29C77 35 80 39 84 39C88 39 91 35 91 29H77Z"
        fill="#FFFFFF"
      />
      <circle cx="82.5" cy="26.5" r="1.1" fill="#292524" />
      <circle cx="87.5" cy="26.5" r="1.1" fill="#292524" />
      <ellipse cx="80" cy="28.5" rx="1.6" ry="1" fill="#FDA4AF" />
      <ellipse cx="89" cy="28.5" rx="1.6" ry="1" fill="#FDA4AF" />
      {/* Mano saludando */}
      <circle cx="95" cy="30" r="3" fill="#DC2626" />

      {/* Cuerpo del trineo */}
      <path
        d="M46 37H98C103 37 107 41 106 46C105 51 100 54 94 54H54C47 54 44 48 46 37Z"
        fill="#DC2626"
      />
      <path
        d="M46 37H98"
        stroke="#FBBF24"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Patines del trineo */}
      <path
        d="M42 58H102C108 58 112 55 113 51"
        stroke="#FBBF24"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M58 54V58M88 54V58" stroke="#FBBF24" strokeWidth="2.5" />

      {/* Reno 3 (trasero) */}
      <g transform="translate(128, 24)">
        <path d="M18 10L16 2M18 6L21 3" stroke="#FDE68A" strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="10" cy="22" rx="10" ry="6.5" fill="#A16207" />
        <circle cx="20" cy="14" r="6" fill="#B45309" />
        <circle cx="22" cy="13" r="1" fill="#1C1917" />
        <circle cx="26" cy="15" r="1.8" fill="#451A03" />
        <path d="M4 27L1 33M15 27L18 33" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Reno 2 (medio) */}
      <g transform="translate(166, 21)">
        <path d="M18 10L16 2M18 6L21 3" stroke="#FDE68A" strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="10" cy="22" rx="10" ry="6.5" fill="#B45309" />
        <circle cx="20" cy="14" r="6" fill="#D97706" />
        <circle cx="22" cy="13" r="1" fill="#1C1917" />
        <circle cx="26" cy="15" r="1.8" fill="#451A03" />
        <path d="M4 27L1 33M15 27L18 33" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Rodolfo (adelante con nariz roja brillante) */}
      <g transform="translate(204, 18)">
        <path d="M18 10L16 1M18 5L22 2" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="10" cy="22" rx="10.5" ry="6.8" fill="#B45309" />
        <circle cx="21" cy="14" r="6.5" fill="#D97706" />
        <circle cx="23" cy="13" r="1.1" fill="#1C1917" />
        <ellipse cx="21" cy="16" rx="1.6" ry="1" fill="#FDA4AF" />
        {/* Nariz roja brillante */}
        <circle cx="28" cy="15" r="3" fill="#EF4444" />
        <circle cx="27" cy="14" r="0.9" fill="#FECACA" />
        <path d="M4 27L1 34M16 27L19 34" stroke="#92400E" strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}
