
import React from 'react';
import PersonPageLayout from '../components/PersonPageLayout';

const PetrovPage: React.FC = () => {
  const petrovStory = [
    "On September 26, 1983, Stanislav Petrov was the duty officer at the Serpukhov-15 bunker near Moscow, the command center for the Soviet Union's early-warning satellite system. Shortly after midnight, the system reported that a single intercontinental ballistic missile had been launched from the United States, followed by up to four more.",
    "Petrov's training and standing orders dictated that he report any incoming missile attack to his superiors, which would have almost certainly triggered a retaliatory nuclear strike from the Soviet Union. However, Petrov judged the reports to be a false alarm. He reasoned that a first strike from the US would be an all-out attack, not just a few missiles. He also knew the satellite system was new and could be unreliable.",
    "Instead of escalating the situation, he reported a system malfunction to his superiors. His decision was later proven correct; the false alarm was caused by a rare alignment of sunlight on high-altitude clouds and the satellites' Molniya orbits. By disobeying orders and using his own judgment, Stanislav Petrov single-handedly prevented a nuclear war that could have ended civilization.",
    "His actions were kept secret for over a decade. He is remembered as 'The Man Who Saved the World'."
  ];

  return (
    <PersonPageLayout
      name="Stanislav Petrov"
      title="The Man Who Averted Nuclear War"
      imageUrl="https://picsum.photos/seed/petrov/400/400"
      imageAlt="Portrait of Stanislav Petrov"
      story={petrovStory}
      wikiUrl="https://en.wikipedia.org/wiki/Stanislav_Petrov"
      eventDate="September 26, 1983"
      eventLocation="Serpukhov-15 bunker, Soviet Union"
    />
  );
};

export default PetrovPage;
