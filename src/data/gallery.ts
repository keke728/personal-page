// Everything shown on the gallery page. Pictures live in src/assets/gallery, named by `file`.
// To add one: put the .jpg in that folder and add a line here.

export interface Dish {
  file: string;
  title: string;
  alt: string;
}

export interface Photo {
  file: string;
  alt: string;
  /** Shown under the enlarged photo. Leave out when unsure. */
  place?: string;
  /** A portrait photo, as tall as three landscape ones. */
  tall?: boolean;
}

export const dishes: Dish[] = [
  { file: 'food-01', title: 'Pumpkin Rice Cake', alt: 'Round orange rice cakes shaped like little pumpkins, each with a dark stem, on a blue and white plate' },
  { file: 'food-02', title: 'Mung Bean Cake', alt: 'Pale green mung bean cakes pressed into a bear and other cartoon animals, in a white bowl' },
  { file: 'food-03', title: 'Heart-Shaped Waffle', alt: 'Heart-shaped waffles beside a green salad with cherry tomatoes, on a striped tablecloth' },
  { file: 'food-04', title: 'Pumpkin Muffin', alt: 'Muffins topped with paper pumpkins and black cats' },
  { file: 'food-05', title: 'Chocolate Crepe Cake Roll', alt: 'Crepe rolls with cream and blueberries in red dishes, with a small paper ballerina standing on top' },
  { file: 'food-06', title: 'Tamagoyaki', alt: 'Slices of rolled omelette wrapped in strips of seaweed, on a blue patterned plate' },
  { file: 'food-07', title: 'Coffee Latte Art', alt: 'A cup of coffee with a heart in the foam, seen from above on black, next to yellow flowers' },
  { file: 'food-08', title: 'Pumpkin Rose', alt: 'Bright yellow steamed buns rolled into roses' },
  { file: 'food-09', title: 'Cute Yogurt-Berry Parfait', alt: 'A bowl heaped with berries, with candy eyes peeking out of the top' },
  { file: 'food-10', title: 'Giraffe Swiss Roll Cake', alt: 'Slices of Swiss roll with brown and yellow giraffe patches' },
  { file: 'food-11', title: 'Purple Sweet Potato Tower', alt: 'A tower of purple sweet potato, strawberries and blueberries on a white plate, with potted plants behind' },
  { file: 'food-12', title: 'Berry Smoothie', alt: 'Two smoothie bowls topped with rings of sliced strawberries and blueberries' },
  { file: 'food-13', title: 'Spinach Wrap', alt: 'A green spinach wrap cut open, with strawberries around it' },
  { file: 'food-14', title: 'Mung Bean Cake', alt: 'A pale green mung bean cake in the shape of a smiling whale, on a glass plate over dark wood' },
  { file: 'food-15', title: 'Mung Bean Cake', alt: 'Yellow mung bean cakes shaped like Hello Kitty, on a cooling rack' },
  { file: 'food-16', title: 'Bread Pudding', alt: 'Bread pudding with blueberries in a small yellow baking dish' },
  { file: 'food-17', title: 'Taiyaki', alt: 'Golden fish-shaped taiyaki cakes on a plate, with a row of small red tomatoes' },
  { file: 'food-18', title: 'Aebleskiver', alt: 'A pile of round Danish pancakes, each looking up with a pair of candy eyes' },
  { file: 'food-19', title: 'Soba', alt: 'A bowl of buckwheat noodles with lettuce, egg and tomatoes' },
];

export const photos: Photo[] = [
  { file: 'snow-1', alt: 'A half-frozen lake with a dark open edge, ringed by snowy pines' },
  { file: 'snow-2', alt: 'Tall, dark tree trunks standing in fresh snow' },
  { file: 'aspen-1', alt: 'Snow-striped mountain peaks behind golden aspen trees under a clear blue sky', place: 'Aspen' },
  { file: 'aspen-2', alt: 'A mountainside covered in yellow and green trees, with snow along the ridge', place: 'Aspen' },
  { file: 'aspen-3', alt: 'A calm lake with a pebbled shore and a bank of yellow trees', place: 'Aspen' },
  { file: 'beijing-1', alt: 'Red walls and golden roofs of a palace gate, low under a wide pale sky', place: 'Beijing' },
  { file: 'beijing-2', alt: 'White blossoms in front of a red wall with green lattice windows', place: 'Beijing', tall: true },
  { file: 'beijing-3', alt: 'The dark outline of a pavilion against a yellow evening sky, with hills behind', place: 'Beijing' },
  { file: 'tianjin-1', alt: 'An orange building with white trim and a pointed red turret, against a deep blue sky', place: 'Tianjin' },
  { file: 'tianjin-2', alt: 'A river at night, with a pink ring of light from a Ferris wheel reflected in the water', place: 'Tianjin' },
  { file: 'florida-1', alt: 'A striped lighthouse sending its beam into a purple night sky', place: 'Florida' },
  { file: 'florida-2', alt: 'The corner tower of an old stone fort under pink and violet clouds', place: 'Florida' },
  { file: 'florida-3', alt: 'A long drawbridge, open in the middle, on a thin line between pale sea and sky', place: 'Florida' },
  { file: 'hongkong-1', alt: 'Figures of Ariel and Prince Eric in a small boat, lit up in the dark of a theme park ride', place: 'Hong Kong' },
  { file: 'hongkong-2', alt: 'Pale towers and blue roofs of a fairy-tale castle', place: 'Hong Kong' },
  { file: 'macau-1', alt: 'A blue restaurant sign with a rooster, hanging beside bright blue balconies', place: 'Macau' },
  { file: 'macau-2', alt: 'Yellow buildings with green shutters along a narrow street, under a white sky', place: 'Macau' },
  { file: 'macau-3', alt: 'A slice of layered serradura cake in a shop window, with its name on a small card', place: 'Macau' },
  { file: 'sandiego-1', alt: 'A painter in a straw hat sitting on a wall, facing the ocean, with an easel and seaside paintings alongside', place: 'San Diego' },
  { file: 'sandiego-2', alt: 'A sea lion on the rocks, looking back over its shoulder', place: 'San Diego' },
  { file: 'sandiego-3', alt: 'People scattered across a small sheltered beach, seen from above', place: 'San Diego' },
  { file: 'garden-1', alt: 'A tall, balanced red rock against blue sky and small white clouds', place: 'Garden of the Gods' },
  { file: 'garden-2', alt: 'Red rocks and green trees opening onto a valley, with blue mountains far away', place: 'Garden of the Gods' },
  { file: 'museum-1', alt: 'Black and white: a cloud of paper butterflies spreading across a gallery wall' },
  { file: 'museum-2', alt: 'Black and white: a sculpture of a winged figure on a pedestal, casting a long shadow' },
  { file: 'museum-3', alt: 'Black and white: a small seated figure in a corner, facing rows of tiny figures on the floor' },
  { file: 'vancouver-1', alt: 'A sign reading The Canadian Trail above a few people in dark coats, in thick grey fog by the water', place: 'Vancouver' },
  { file: 'vancouver-2', alt: 'White columns scattered with red maple leaves, beside a flight of steps', place: 'Vancouver' },
  { file: 'vancouver-3', alt: 'A grand stone hotel with a green copper roof, seen past a glass canopy', place: 'Vancouver' },
  { file: 'sanfrancisco-1', alt: 'The Golden Gate Bridge crossing the bay under a bright, cloudy sky', place: 'San Francisco' },
  { file: 'sanfrancisco-2', alt: 'Cable car tracks curving up a steep street, seen from the crossing', place: 'San Francisco' },
  { file: 'sanfrancisco-3', alt: 'A Grant Avenue street sign in English and Chinese, tilted across the frame', place: 'San Francisco' },
  { file: 'newyork-1', alt: 'A statue in front of tall, glowing blue billboards at night', place: 'New York', tall: true },
  { file: 'newyork-2', alt: 'Passengers seen as shadows through the clouded windows of a red tour bus' },
  { file: 'hamburg-1', alt: 'A street performer in a flat cap making a huge soap bubble in an open square', place: 'Hamburg' },
  { file: 'hamburg-2', alt: 'The clock tower of the city hall, with a folded red umbrella at the edge of the frame', place: 'Hamburg' },
  { file: 'hamburg-3', alt: 'A straight canal between tall office buildings, with a low bridge at the end', place: 'Hamburg' },
];
