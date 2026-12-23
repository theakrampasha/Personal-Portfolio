import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { useState } from 'react';

interface SignatureStroke {
  d: string;
  delay: number;
  duration: number;
}

const SIGNATURE_STROKES: SignatureStroke[] = [
  {
    d: 'M 21.0 428.0 Q 26.0 431.0 33.0 430.5 Q 40.0 430.0 41.5 429.0 Q 43.0 428.0 40.5 429.5 Q 38.0 431.0 37.5 432.5 Q 37.0 434.0 35.5 432.5 T 34.0 431.0',
    delay: 0.0,
    duration: 0.06,
  },
  {
    d: 'M 191.0 159.0 Q 185.0 180.0 184.0 192.5 Q 183.0 205.0 179.5 208.0 Q 176.0 211.0 174.5 220.5 Q 173.0 230.0 172.0 233.0 Q 171.0 236.0 169.0 237.5 Q 167.0 239.0 164.5 237.5 Q 162.0 236.0 158.5 223.5 Q 155.0 211.0 147.0 197.0 Q 139.0 183.0 133.5 177.0 Q 128.0 171.0 120.0 166.5 Q 112.0 162.0 109.0 161.5 Q 106.0 161.0 96.5 162.5 Q 87.0 164.0 81.5 167.5 Q 76.0 171.0 64.0 184.5 Q 52.0 198.0 46.0 210.5 Q 40.0 223.0 37.5 238.5 Q 35.0 254.0 35.0 265.5 Q 35.0 277.0 38.0 296.0 Q 41.0 315.0 43.0 321.5 Q 45.0 328.0 48.5 336.0 Q 52.0 344.0 59.0 355.0 Q 66.0 366.0 71.5 371.5 Q 77.0 377.0 86.5 384.0 Q 96.0 391.0 101.0 386.0 Q 106.0 381.0 112.5 372.0 Q 119.0 363.0 119.0 361.5 Q 119.0 360.0 134.0 331.5 Q 149.0 303.0 156.0 281.0 Q 163.0 259.0 164.5 258.0 Q 166.0 257.0 166.0 248.5 T 166.0 240.0',
    delay: 0.051,
    duration: 0.432,
  },
  {
    d: 'M 57.0 421.0 Q 82.0 405.0 88.5 398.0 Q 95.0 391.0 94.5 392.0 Q 94.0 393.0 96.0 392.0 Q 98.0 391.0 100.0 393.0 Q 102.0 395.0 121.5 401.0 Q 141.0 407.0 158.0 405.5 Q 175.0 404.0 184.5 398.5 Q 194.0 393.0 194.5 385.0 Q 195.0 377.0 191.5 355.0 Q 188.0 333.0 187.0 318.5 Q 186.0 304.0 182.5 301.0 Q 179.0 298.0 175.5 283.5 Q 172.0 269.0 170.5 264.5 Q 169.0 260.0 167.5 259.0 T 166.0 258.0',
    delay: 0.418,
    duration: 0.2,
  },
  // Straight vertical stem of 'A'
  {
    d: 'M 191.0 157.0 L 194.5 385.0',
    delay: 0.56,
    duration: 0.16,
  },
  {
    d: 'M 181.0 208.0 Q 183.0 207.0 184.0 208.0 Q 185.0 209.0 185.5 212.0 Q 186.0 215.0 186.0 227.0 Q 186.0 239.0 187.5 248.5 Q 189.0 258.0 189.0 274.0 Q 189.0 290.0 188.0 296.0 T 187.0 302.0',
    delay: 0.62,
    duration: 0.066,
  },
  {
    d: 'M 196.0 388.0 Q 203.0 386.0 211.5 376.5 Q 220.0 367.0 224.5 356.5 Q 229.0 346.0 230.5 339.0 Q 232.0 332.0 234.0 330.0 Q 236.0 328.0 236.0 307.0 Q 236.0 286.0 234.0 283.0 Q 232.0 280.0 229.5 250.0 Q 227.0 220.0 227.5 202.5 Q 228.0 185.0 230.5 173.5 Q 233.0 162.0 236.0 157.5 Q 239.0 153.0 242.0 153.0 Q 245.0 153.0 246.5 154.5 Q 248.0 156.0 250.5 162.5 Q 253.0 169.0 252.5 186.0 Q 252.0 203.0 247.0 238.5 Q 242.0 274.0 243.5 276.0 Q 245.0 278.0 249.0 276.5 Q 253.0 275.0 258.0 262.5 Q 263.0 250.0 264.0 249.0 Q 265.0 248.0 265.5 249.0 Q 266.0 250.0 265.0 250.0 T 264.0 250.0',
    delay: 0.67,
    duration: 0.288,
  },
  {
    d: 'M 237.0 286.0 Q 245.0 279.0 248.5 278.0 Q 252.0 277.0 254.0 278.5 Q 256.0 280.0 259.0 289.5 Q 262.0 299.0 264.5 301.5 Q 267.0 304.0 271.0 304.5 Q 275.0 305.0 276.5 304.5 Q 278.0 304.0 282.0 299.0 Q 286.0 294.0 286.0 285.5 Q 286.0 277.0 285.0 275.5 Q 284.0 274.0 282.0 274.0 Q 280.0 274.0 278.5 276.5 Q 277.0 279.0 280.5 282.0 Q 284.0 285.0 288.5 284.0 Q 293.0 283.0 299.0 279.5 T 305.0 276.0',
    delay: 0.91,
    duration: 0.091,
  },
  {
    d: 'M 306.0 257.0 Q 306.0 274.0 307.0 275.5 Q 308.0 277.0 309.0 285.0 Q 310.0 293.0 312.0 295.0 Q 314.0 297.0 313.0 296.5 T 312.0 296.0',
    delay: 0.98,
    duration: 0.06,
  },
  {
    d: 'M 376.0 276.0 Q 371.0 287.0 367.5 289.0 Q 364.0 291.0 358.0 282.5 Q 352.0 274.0 352.0 268.0 Q 352.0 262.0 350.5 260.5 Q 349.0 259.0 346.5 258.5 Q 344.0 258.0 342.5 256.0 Q 341.0 254.0 340.0 254.0 Q 339.0 254.0 333.5 260.0 Q 328.0 266.0 326.5 270.0 Q 325.0 274.0 325.0 281.0 Q 325.0 288.0 328.0 291.0 Q 331.0 294.0 334.0 293.5 Q 337.0 293.0 339.5 291.0 Q 342.0 289.0 345.5 282.5 T 349.0 276.0',
    delay: 1.03,
    duration: 0.096,
  },
  {
    d: 'M 378.0 260.0 Q 378.0 273.0 380.0 274.5 Q 382.0 276.0 382.5 278.5 Q 383.0 281.0 385.0 282.0 Q 387.0 283.0 391.5 279.0 Q 396.0 275.0 397.0 269.5 Q 398.0 264.0 399.5 261.5 Q 401.0 259.0 402.5 258.5 Q 404.0 258.0 407.0 263.0 Q 410.0 268.0 413.0 267.5 Q 416.0 267.0 423.5 259.0 Q 431.0 251.0 431.5 245.0 T 432.0 239.0',
    delay: 1.11,
    duration: 0.074,
  },
  {
    d: 'M 429.0 254.0 Q 432.0 252.0 433.5 253.5 Q 435.0 255.0 437.0 260.5 Q 439.0 266.0 440.5 267.0 T 442.0 268.0',
    delay: 1.17,
    duration: 0.06,
  },
  {
    d: 'M 514.0 264.0 Q 518.0 267.0 522.5 267.5 Q 527.0 268.0 537.0 263.5 Q 547.0 259.0 560.5 246.5 Q 574.0 234.0 580.0 226.0 Q 586.0 218.0 588.0 217.0 Q 590.0 216.0 592.0 217.0 Q 594.0 218.0 597.0 215.5 Q 600.0 213.0 601.5 204.5 Q 603.0 196.0 599.5 193.5 Q 596.0 191.0 597.5 189.0 Q 599.0 187.0 596.5 188.5 Q 594.0 190.0 596.5 188.0 Q 599.0 186.0 602.5 180.5 Q 606.0 175.0 604.5 179.0 Q 603.0 183.0 604.5 185.5 Q 606.0 188.0 604.5 191.5 T 603.0 195.0',
    delay: 1.22,
    duration: 0.125,
  },
  {
    d: 'M 599.0 326.0 Q 598.0 272.0 596.5 266.5 Q 595.0 261.0 594.5 240.0 Q 594.0 219.0 592.5 217.5 Q 591.0 216.0 592.0 205.5 Q 593.0 195.0 593.0 192.5 Q 593.0 190.0 592.0 189.0 Q 591.0 188.0 591.5 162.5 Q 592.0 137.0 595.0 105.0 Q 598.0 73.0 601.5 58.0 Q 605.0 43.0 608.5 36.0 Q 612.0 29.0 615.0 26.0 Q 618.0 23.0 620.0 22.5 Q 622.0 22.0 623.0 23.5 Q 624.0 25.0 624.0 29.0 Q 624.0 33.0 620.5 54.0 Q 617.0 75.0 617.0 80.0 Q 617.0 85.0 616.0 86.5 Q 615.0 88.0 614.5 97.0 Q 614.0 106.0 613.0 108.0 Q 612.0 110.0 611.0 125.5 Q 610.0 141.0 608.0 151.0 Q 606.0 161.0 606.5 167.5 Q 607.0 174.0 611.0 177.0 Q 615.0 180.0 620.0 187.0 Q 625.0 194.0 627.5 194.5 Q 630.0 195.0 631.0 184.5 Q 632.0 174.0 637.5 169.0 Q 643.0 164.0 646.5 163.0 Q 650.0 162.0 653.5 162.5 Q 657.0 163.0 661.0 166.0 Q 665.0 169.0 665.5 181.0 Q 666.0 193.0 670.5 196.5 Q 675.0 200.0 681.0 195.5 Q 687.0 191.0 688.0 187.5 Q 689.0 184.0 692.5 181.5 Q 696.0 179.0 696.0 176.5 Q 696.0 174.0 694.5 173.5 Q 693.0 173.0 690.5 169.5 Q 688.0 166.0 687.5 161.0 Q 687.0 156.0 691.0 151.0 Q 695.0 146.0 698.5 145.5 Q 702.0 145.0 703.0 146.0 Q 704.0 147.0 704.0 150.5 Q 704.0 154.0 702.0 162.0 Q 700.0 170.0 698.5 171.5 Q 697.0 173.0 697.0 176.0 Q 697.0 179.0 700.5 183.5 Q 704.0 188.0 704.0 190.5 Q 704.0 193.0 701.5 197.0 T 699.0 201.0',
    delay: 1.32,
    duration: 0.492,
  },
  {
    d: 'M 646.0 195.0 Q 636.0 199.0 634.5 199.0 Q 633.0 199.0 631.5 197.5 Q 630.0 196.0 633.0 198.0 Q 636.0 200.0 638.5 204.0 Q 641.0 208.0 642.5 208.5 Q 644.0 209.0 654.5 201.5 T 665.0 194.0',
    delay: 1.79,
    duration: 0.06,
  },
  {
    d: 'M 737.0 105.0 Q 745.0 60.0 742.5 59.0 Q 740.0 58.0 737.5 60.5 Q 735.0 63.0 731.5 77.5 Q 728.0 92.0 729.0 119.5 Q 730.0 147.0 731.5 158.0 Q 733.0 169.0 734.5 170.5 Q 736.0 172.0 739.0 169.5 Q 742.0 167.0 743.5 161.0 Q 745.0 155.0 748.0 152.5 Q 751.0 150.0 753.0 157.0 Q 755.0 164.0 758.5 168.5 Q 762.0 173.0 764.0 173.5 Q 766.0 174.0 775.0 169.0 Q 784.0 164.0 785.5 153.5 Q 787.0 143.0 786.5 140.5 Q 786.0 138.0 783.0 134.5 Q 780.0 131.0 777.5 131.0 Q 775.0 131.0 772.0 134.0 Q 769.0 137.0 767.0 142.5 Q 765.0 148.0 765.5 158.5 Q 766.0 169.0 767.0 170.0 T 768.0 171.0',
    delay: 1.92,
    duration: 0.222,
  },
  // Final downstroke of 'a' in Pasha
  {
    d: 'M 785.0 164.0 Q 787.5 173.0 790.0 182.0',
    delay: 2.11,
    duration: 0.07,
  },
];

const UNDERLINE_MAIN = 'M 38 458 Q 415 414 802 364';
const UNDERLINE_ACCENT = 'M 190 476 Q 465 444 718 402';

export function Signature() {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="relative flex flex-col items-center justify-center mt-6 mb-4 select-none"
    >
      {/* Ambient aura behind signature */}
      <motion.div
        animate={{
          opacity: [0.35, 0.65, 0.35],
          scale: [0.96, 1.04, 0.96],
        }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-x-4 top-1/2 -translate-y-1/2 h-24 rounded-full bg-gradient-to-r from-[#F4845F]/20 via-[#E882B4]/25 to-[#6EB5FF]/20 blur-2xl pointer-events-none"
      />

      <motion.button
        type="button"
        onClick={() => setReplayKey((k) => k + 1)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        title="Click to replay signature"
        aria-label="Akram Pasha handwritten signature — click to replay animation"
        className="group relative px-6 py-3 rounded-2xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E882B4]/60 transition-colors"
      >
        <svg
          key={replayKey}
          viewBox="0 0 830 495"
          className="w-60 sm:w-76 md:w-84 h-auto overflow-visible drop-shadow-[0_4px_18px_rgba(232,130,180,0.35)] group-hover:drop-shadow-[0_6px_26px_rgba(232,130,180,0.6)] transition-all duration-500"
          fill="none"
          role="img"
          aria-label="Akram Pasha signature"
        >
          <defs>
            <linearGradient id="signatureInkGradient" x1="0%" y1="70%" x2="100%" y2="20%">
              <stop offset="0%" stopColor="#F4845F" />
              <stop offset="50%" stopColor="#E882B4" />
              <stop offset="100%" stopColor="#6EB5FF" />
            </linearGradient>

            <linearGradient id="signatureShimmerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="45%" stopColor="rgba(255,255,255,0)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.9)" />
              <stop offset="55%" stopColor="rgba(255,255,255,0)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>

            <filter id="signatureGlow" x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle ghost underlay */}
          <g opacity="0.09" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
            {SIGNATURE_STROKES.map((stroke, idx) => (
              <path key={`ghost-${idx}`} d={stroke.d} />
            ))}
            <circle cx="810.5" cy="163.0" r="5" fill="currentColor" stroke="none" />
            <path d={UNDERLINE_MAIN} strokeWidth="6" />
            <path d={UNDERLINE_ACCENT} strokeWidth="3.5" />
          </g>

          {/* Animated handwritten ink strokes */}
          <g filter="url(#signatureGlow)">
            {SIGNATURE_STROKES.map((stroke, idx) => (
              <motion.path
                key={`ink-${idx}`}
                d={stroke.d}
                stroke="url(#signatureInkGradient)"
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  pathLength: {
                    delay: 0.25 + stroke.delay,
                    duration: stroke.duration,
                    ease: 'easeInOut',
                  },
                  opacity: {
                    delay: 0.25 + stroke.delay,
                    duration: 0.05,
                  },
                }}
              />
            ))}

            {/* Crisp final dot '.' */}
            <motion.circle
              cx="810.5"
              cy="163.0"
              r="5.5"
              fill="url(#signatureInkGradient)"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                delay: 2.48,
                duration: 0.22,
                type: 'spring',
                stiffness: 420,
                damping: 18,
              }}
            />

            {/* Calligraphic animated underline flourish */}
            <motion.path
              d={UNDERLINE_MAIN}
              stroke="url(#signatureInkGradient)"
              strokeWidth="6.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                pathLength: { delay: 2.65, duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                opacity: { delay: 2.65, duration: 0.06 },
              }}
            />
            <motion.path
              d={UNDERLINE_ACCENT}
              stroke="url(#signatureInkGradient)"
              strokeWidth="3.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.72 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                pathLength: { delay: 2.86, duration: 0.52, ease: [0.22, 1, 0.36, 1] },
                opacity: { delay: 2.86, duration: 0.08 },
              }}
            />
          </g>

          {/* Luminous shimmer pass after signature + underline complete */}
          <motion.g
            initial={{ opacity: 0 }}
            whileInView={{ opacity: [0, 0.85, 0] }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: 3.45, duration: 1.05, ease: 'easeInOut' }}
            stroke="url(#signatureShimmerGradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {SIGNATURE_STROKES.map((stroke, idx) => (
              <path key={`shimmer-${idx}`} d={stroke.d} />
            ))}
            <path d={UNDERLINE_MAIN} strokeWidth="6.5" />
          </motion.g>
        </svg>

        {/* Subtle signature label + replay hint */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 3.1, duration: 0.6 }}
          className="mt-1 flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-gray-500 dark:text-gray-400"
        >
          <span>Akram Pasha</span>
          <RotateCcw
            size={11}
            className="opacity-0 -translate-x-1 group-hover:opacity-80 group-hover:translate-x-0 group-hover:-rotate-90 transition-all duration-300 text-[#E882B4]"
          />
        </motion.div>
      </motion.button>
    </motion.div>
  );
}
