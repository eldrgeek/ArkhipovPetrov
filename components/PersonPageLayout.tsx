
import React from 'react';

interface PersonPageLayoutProps {
  name: string;
  title: string;
  imageUrl: string;
  imageAlt: string;
  story: string[];
  wikiUrl: string;
  eventDate: string;
  eventLocation: string;
}

const PersonPageLayout: React.FC<PersonPageLayoutProps> = ({
  name,
  title,
  imageUrl,
  imageAlt,
  story,
  wikiUrl,
  eventDate,
  eventLocation,
}) => {
  return (
    <div className="max-w-4xl mx-auto animate-fadeIn">
      <div className="bg-light-navy rounded-lg shadow-2xl p-6 md:p-10">
        <div className="flex flex-col md:flex-row md:space-x-8 items-center">
          <div className="md:w-1/3 mb-6 md:mb-0">
            <img 
              src={imageUrl} 
              alt={imageAlt} 
              className="rounded-full w-48 h-48 md:w-56 md:h-56 object-cover mx-auto border-4 border-accent shadow-lg"
            />
          </div>
          <div className="md:w-2/3 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-bold text-lightest-slate mb-2" style={{ fontFamily: 'Lora, serif' }}>{name}</h2>
            <p className="text-xl text-accent font-medium mb-4">{title}</p>
            <div className="text-light-slate">
              <p><strong>Event Date:</strong> {eventDate}</p>
              <p><strong>Location:</strong> {eventLocation}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-lightest-navy my-8"></div>

        <div className="prose prose-lg max-w-none text-light-slate prose-headings:text-lightest-slate prose-strong:text-light-slate">
          {story.map((paragraph, index) => (
            <p key={index} className="mb-4 leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href={wikiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-accent text-navy font-bold py-3 px-8 rounded-lg shadow-md hover:bg-opacity-80 transition-transform transform hover:scale-105 duration-300"
          >
            Learn More on Wikipedia
          </a>
        </div>
      </div>
    </div>
  );
};

export default PersonPageLayout;
