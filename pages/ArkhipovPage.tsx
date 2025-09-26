
import React from 'react';
import PersonPageLayout from '../components/PersonPageLayout';

const ArkhipovPage: React.FC = () => {
  const arkhipovStory = [
    "During the height of the Cuban Missile Crisis in October 1962, Vasili Arkhipov was a flotilla commander and second-in-command of the Soviet submarine B-59. The submarine was detected by the US Navy near Cuba and was subjected to depth charges, intended to force it to surface for identification.",
    "Unknown to the Americans, the B-59 was armed with a nuclear-tipped torpedo. The submarine's captain, Valentin Savitsky, believing war had already broken out, wanted to launch the weapon. The political officer on board, Ivan Maslennikov, also agreed. The protocol for launching the nuclear torpedo required the unanimous consent of the three senior officers on board.",
    "Arkhipov was the only one who dissented. Despite the immense pressure and the chaotic conditions inside the hot, poorly ventilated submarine, he argued against the launch. He calmed the captain and persuaded him to surface and await orders from Moscow. His reasoned argument and cool head prevailed, preventing a nuclear launch that would have provoked a devastating retaliatory response from the United States.",
    "His crucial decision remained a secret for 40 years. Thomas Blanton, director of the National Security Archive, later stated that Arkhipov 'saved the world'."
  ];

  return (
    <PersonPageLayout
      name="Vasili Arkhipov"
      title="The Man Who Prevented Nuclear War"
      imageUrl="https://picsum.photos/seed/arkhipov/400/400"
      imageAlt="Portrait of Vasili Arkhipov"
      story={arkhipovStory}
      wikiUrl="https://en.wikipedia.org/wiki/Vasili_Arkhipov"
      eventDate="October 27, 1962"
      eventLocation="Near Cuba, aboard submarine B-59"
    />
  );
};

export default ArkhipovPage;
