import type { LetterContent } from '../data/christmas';

interface LetterPaperProps {
  letter: LetterContent;
  className?: string;
}

export function LetterPaper({ letter, className = '' }: LetterPaperProps) {
  return (
    <article
      className={`scrapbook-card paper-texture rounded-3xl p-6 sm:p-8 ${className}`}
    >
      <p className="font-handwriting text-3xl text-[#AD3B49]">
        {letter.salutation}
      </p>
      <div className="mt-4 space-y-4">
        {letter.paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="text-[15px] leading-relaxed text-[#795F53]"
          >
            {paragraph}
          </p>
        ))}
      </div>
      {(letter.closing || letter.signature) && (
        <div className="pt-6 text-right">
          {letter.closing && (
            <p className="font-serif-vintage text-base text-[#977D70] italic">
              {letter.closing}
            </p>
          )}
          {letter.signature && (
            <p
              className={`font-handwriting text-3xl text-[#AD3B49] ${letter.closing ? 'mt-1' : ''}`}
            >
              {letter.signature}
            </p>
          )}
        </div>
      )}
    </article>
  );
}
