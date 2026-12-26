'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  Apple,
  Droplets,
  Clock,
  Users,
  Zap,
  ChefHat,
  Plus,
  Check,
  ShoppingCart,
  Copy,
  Trash2,
  Sparkles,
} from 'lucide-react';

export default function DietPage() {
  const [selectedMealIds, setSelectedMealIds] = useState([
    'josh-breakfast',
    'josh-lunch',
    'josh-dinner',
  ]);
  const [pintsLogged, setPintsLogged] = useState(0);
  const [copiedList, setCopiedList] = useState(false);
  const [manualList, setManualList] = useState('');
  const resetCopy = () => {
    setCopiedList(false);
    setManualList('');
  };

  const recipes = [
    {
      id: 'power-1',
      title: 'Budget Power Breakfast Bowl',
      category: 'Breakfast',
      prepTime: '10 min',
      servings: 1,
      difficulty: 'Easy',
      description:
        'A cheap and healthy breakfast using Aldi & Lidl ingredients. High protein, high fibre, and under £2 per serving!',
      ingredients: [
        { item: 'Aldi Brooklea Greek Style Natural Yoghurt (500g)', amount: '150g', category: 'Protein', price: '£0.89', pricePerServing: '£0.27' },
        { item: 'Lidl Crownfield Porridge Oats (1kg)', amount: '50g', category: 'Carbs', price: '£0.95', pricePerServing: '£0.05' },
        { item: 'Aldi Bramwells Frozen Mixed Berries (1kg)', amount: '75g', category: 'Fruits', price: '£2.49', pricePerServing: '£0.19' },
        { item: 'Lidl Crownfield Mixed Nuts (200g)', amount: '25g', category: 'Healthy Fats', price: '£1.99', pricePerServing: '£0.25' },
        { item: 'Aldi Bramwells Clear Honey (340g)', amount: '15g', category: 'Natural Sweetener', price: '£1.29', pricePerServing: '£0.06' },
        { item: 'Lidl Crownfield Chia Seeds (200g)', amount: '10g', category: 'Superfoods', price: '£1.99', pricePerServing: '£0.10' },
      ],
      instructions: [
        'Mix Greek yoghurt with honey in a bowl',
        'Add porridge oats and chia seeds, stir well',
        'Prepare berries according to the pack, cooking and cooling first if required. Add the berries and nuts.',
        'Let sit for 5 minutes to allow oats to soften',
        'Enjoy immediately for best texture',
      ],
      macros: { protein: '22g', carbs: '42g', fat: '16g', calories: '380' },
    },
    {
      id: 'power-2',
      title: 'Quick Turkey & Sweet Potato Bowl',
      category: 'Post-Workout',
      prepTime: '15 min',
      servings: 1,
      difficulty: 'Easy',
      description:
        'A protein-packed meal using lean turkey and sweet potato. Perfect post-workout fuel under £3!',
      ingredients: [
        { item: 'Lidl Crownfield Turkey Breast Fillets (400g)', amount: '150g', category: 'Protein', price: '£2.99', pricePerServing: '£1.12' },
        { item: 'Aldi Bramwells Sweet Potatoes (1kg)', amount: '200g', category: 'Carbs', price: '£1.29', pricePerServing: '£0.26' },
        { item: 'Aldi Bramwells Frozen Broccoli (1kg)', amount: '100g', category: 'Vegetables', price: '£1.49', pricePerServing: '£0.15' },
        { item: 'Lidl Crownfield Olive Oil (500ml)', amount: '1 tbsp', category: 'Healthy Fats', price: '£2.99', pricePerServing: '£0.09' },
        { item: 'Aldi Bramwells Garlic (3 pack)', amount: '2 cloves', category: 'Flavour', price: '£0.45', pricePerServing: '£0.03' },
        { item: 'Lidl Crownfield Mixed Herbs (25g)', amount: '1 tsp', category: 'Spices', price: '£0.85', pricePerServing: '£0.01' },
      ],
      instructions: [
        'Dice sweet potato into 1cm cubes and microwave for 4-5 minutes until tender',
        'Season turkey breast with mixed herbs and garlic',
        'Heat olive oil in a pan over medium-high heat',
        'Cook turkey thoroughly. Check the centre with a clean probe for 70°C for at least 2 minutes.',
        'Cook frozen broccoli according to the pack until steaming hot throughout.',
        'Slice turkey and serve over sweet potato with broccoli',
      ],
      macros: { protein: '38g', carbs: '35g', fat: '14g', calories: '420' },
    },
    {
      id: 'power-3',
      title: "Champion's Chicken & Couscous",
      category: 'Lunch/Dinner',
      prepTime: '25 min',
      servings: 4,
      difficulty: 'Medium',
      description: 'A simple, filling meal with budget-friendly ingredients.',
      ingredients: [
        { item: 'Aldi Ashfield Farm Chicken Breast Fillets (650g)', amount: '400g', category: 'Protein', price: '£3.99', pricePerServing: '£0.62' },
        { item: 'Lidl Crownfield Couscous (500g)', amount: '200g', category: 'Carbs', price: '£1.25', pricePerServing: '£0.13' },
        { item: 'Aldi Bramwells Frozen Broccoli (1kg)', amount: '300g', category: 'Vegetables', price: '£1.49', pricePerServing: '£0.11' },
        { item: 'Lidl Crownfield Olive Oil (500ml)', amount: '2 tbsp', category: 'Healthy Fats', price: '£2.99', pricePerServing: '£0.04' },
        { item: 'Aldi Bramwells Garlic (3 pack)', amount: '3 cloves', category: 'Flavour', price: '£0.45', pricePerServing: '£0.01' },
        { item: 'Lidl Crownfield Mixed Herbs (25g)', amount: '2 tsp', category: 'Spices', price: '£0.85', pricePerServing: '£0.01' },
      ],
      instructions: [
        'Cook couscous according to package directions (usually 1:1 ratio with boiling water)',
        'Season chicken breast with mixed herbs and garlic',
        'Heat olive oil in a large pan over medium-high heat',
        'Cook chicken thoroughly. Check the centre with a clean probe for 70°C for at least 2 minutes.',
        'Cook frozen broccoli as directed on the pack until steaming hot.',
        'Slice chicken and serve over couscous with broccoli',
      ],
      macros: { protein: '40g', carbs: '35g', fat: '12g', calories: '395' },
    },
    {
      id: 'power-4',
      title: 'Simple Protein Smoothie',
      category: 'Post-Workout',
      prepTime: '5 min',
      servings: 1,
      difficulty: 'Easy',
      description:
        'A quick and affordable protein smoothie using Aldi & Lidl ingredients. Perfect for post-workout recovery under £2!',
      ingredients: [
        { item: 'Lidl Crownfield Whey Protein Powder (1kg)', amount: '30g', category: 'Protein', price: '£19.99', pricePerServing: '£0.60' },
        { item: 'Aldi Bramwells Bananas (6 pack)', amount: '1 medium', category: 'Fruits', price: '£0.89', pricePerServing: '£0.15' },
        { item: 'Aldi Bramwells Frozen Spinach (1kg)', amount: '50g', category: 'Vegetables', price: '£1.49', pricePerServing: '£0.07' },
        { item: 'Lidl Crownfield Almond Milk (1L)', amount: '250ml', category: 'Liquid Base', price: '£1.25', pricePerServing: '£0.31' },
        { item: 'Lidl Crownfield Peanut Butter (340g)', amount: '15g', category: 'Healthy Fats', price: '£1.99', pricePerServing: '£0.09' },
        { item: 'Ice cubes', amount: '6 cubes', category: 'Other', price: 'Free', pricePerServing: '£0.00' },
      ],
      instructions: [
        'Add almond milk and ice cubes to blender first',
        'Follow the spinach pack instructions. If cooking is required, cook thoroughly and cool before blending. Add the prepared spinach, banana and peanut butter.',
        'Finally add protein powder on top',
        'Blend on high for 60-90 seconds until smooth',
        'Pour into a large glass and enjoy immediately',
      ],
      macros: { protein: '32g', carbs: '28g', fat: '12g', calories: '340' },
    },
    {
      id: 'power-5',
      title: 'Protein-Packed Scrambled Eggs',
      category: 'Breakfast',
      prepTime: '12 min',
      servings: 1,
      difficulty: 'Easy',
      description:
        'A high-protein breakfast scramble with mushrooms and spinach. Quick, healthy, and under £2 per serving!',
      ingredients: [
        { item: 'Aldi Ashfield Farm Large Eggs (6 pack)', amount: '3 eggs', category: 'Protein', price: '£1.25', pricePerServing: '£0.63' },
        { item: 'Aldi Bramwells Mushrooms (250g)', amount: '100g', category: 'Vegetables', price: '£0.89', pricePerServing: '£0.36' },
        { item: 'Aldi Bramwells Frozen Spinach (1kg)', amount: '50g', category: 'Vegetables', price: '£1.49', pricePerServing: '£0.07' },
        { item: 'Lidl Crownfield Olive Oil (500ml)', amount: '1 tsp', category: 'Healthy Fats', price: '£2.99', pricePerServing: '£0.03' },
        { item: 'Aldi Bramwells Garlic (3 pack)', amount: '1 clove', category: 'Flavour', price: '£0.45', pricePerServing: '£0.02' },
        { item: 'Lidl Crownfield Mixed Herbs (25g)', amount: '1/2 tsp', category: 'Spices', price: '£0.85', pricePerServing: '£0.01' },
        { item: 'Lidl Crownfield Wholemeal Bread (800g)', amount: '1 slice', category: 'Carbs', price: '£0.95', pricePerServing: '£0.12' },
      ],
      instructions: [
        'Heat olive oil in a non-stick pan over medium heat',
        'Add sliced mushrooms and garlic, cook for 3-4 minutes until golden',
        'Cook the frozen spinach as directed on the pack until steaming hot throughout.',
        'Crack eggs into a bowl, add mixed herbs and whisk lightly',
        'Pour eggs over vegetables and scramble gently until fully set.',
        'Serve hot with toasted wholemeal bread',
      ],
      macros: { protein: '24g', carbs: '18g', fat: '16g', calories: '320' },
    },
    {
      id: 'power-6',
      alternatives: true,
      title: 'Healthy Snack Alternatives',
      category: 'Snacks',
      prepTime: 'Varies',
      servings: 1,
      difficulty: 'Easy',
      description:
        'Delicious healthy snacks to replace chocolate, crisps, and other unhealthy treats. Sweet and savoury options under £1!',
      ingredients: [
        { item: 'Aldi Brooklea Greek Style Natural Yoghurt (500g)', amount: '150g', category: 'Protein', price: '£0.89', pricePerServing: '£0.27' },
        { item: 'Lidl Crownfield Honey Nut Cereal (500g)', amount: '30g', category: 'Carbs', price: '£1.25', pricePerServing: '£0.08' },
        { item: 'Aldi Bramwells Mixed Berries (1kg frozen)', amount: '50g', category: 'Fruits', price: '£2.49', pricePerServing: '£0.12' },
        { item: 'Lidl Crownfield Mixed Nuts (200g)', amount: '25g', category: 'Healthy Fats', price: '£1.99', pricePerServing: '£0.25' },
        { item: 'Aldi Ashfield Farm Chicken Breast Strips (400g)', amount: '50g', category: 'Protein', price: '£3.99', pricePerServing: '£0.50' },
        { item: 'Lidl Crownfield Popcorn Kernels (500g)', amount: '30g', category: 'Snacks', price: '£0.95', pricePerServing: '£0.06' },
        { item: 'Aldi Bramwells Dark Chocolate (70% cocoa, 100g)', amount: '15g', category: 'Sweet Treat', price: '£1.29', pricePerServing: '£0.19' },
      ],
      instructions: [
        'Prepare frozen berries as directed on the pack, cooking and cooling first where required. Mix with yoghurt and cereal.',
        'Sweet Option 2: Melt dark chocolate and drizzle over mixed nuts for healthy chocolate nuts',
        'For chicken bites, follow the pack instructions. Check the centre of the thickest strip reaches 70°C for at least 2 minutes.',
        'Savory Option 2: Pop popcorn kernels and season with mixed herbs instead of salt',
        'For a quick option, combine nuts with the prepared berries.',
      ],
      macros: { protein: '18g', carbs: '25g', fat: '14g', calories: '280' },
    },
  ];

  const joshDiet = [
    {
      id: 'josh-breakfast',
      title: "Josh's Oat & Protein Pot",
      category: 'Breakfast',
      prepTime: '5 min',
      servings: 1,
      difficulty: 'Easy',
      description:
        "Josh's usual grab-and-go breakfast: filling oats, fibre, healthy fats and slow-release casein protein. Use a sealable container so you can shake it up and go",
      ingredients: [
        { item: 'Apple', amount: '1', category: 'Fruit', price: '£1.50 / 6 pack', pricePerServing: '£0.25' },
        { item: 'Organic oats', amount: '50g', category: 'Carbs', price: '£2.50 / 1kg', pricePerServing: '£0.13' },
        { item: 'Milled flaxseed', amount: '10g', category: 'Healthy fats', price: '£3.00 / 425g', pricePerServing: '£0.07' },
        { item: 'Organic cocoa powder', amount: '5g', category: 'Flavour', price: '£2.00 / 125g', pricePerServing: '£0.08' },
        { item: 'Casein protein powder', amount: '30g', category: 'Protein', price: '£25.00 / 1kg', pricePerServing: '£0.75' },
        { item: 'Chia seeds', amount: '10g', category: 'Fibre', price: '£2.00 / 200g', pricePerServing: '£0.10' },
        { item: 'Peanut butter', amount: '15g', category: 'Healthy fats', price: '£1.80 / 340g', pricePerServing: '£0.08' },
        { item: 'Milk', amount: '200ml', category: 'Liquid', price: '£1.55 / 2 pints', pricePerServing: '£0.27' },
      ],
      instructions: [
        'Add oats, flaxseed, cocoa, casein and chia seeds to a lidded pot.',
        'Stir in the milk and peanut butter until smooth.',
        'Slice the apple on the side or add it to the pot.',
        'Leave overnight in the fridge, or eat after a few minutes once the oats have softened.',
      ],
      macros: { protein: '35g', carbs: '55g', fat: '17g', calories: '510' },
    },
    {
      id: 'josh-banana',
      title: 'Work Banana',
      category: 'Snack',
      prepTime: '1 min',
      servings: 1,
      difficulty: 'Easy',
      description: 'A simple, portable mid-morning snack that needs no prep and is easy on the budget.',
      ingredients: [
        { item: 'Banana', amount: '1 medium', category: 'Fruit', price: '£1.10 / 6 pack', pricePerServing: '£0.18' },
      ],
      instructions: [
        'Put a banana in your work bag with breakfast.',
        'Eat it when you need a quick energy boost before lunch.',
      ],
      macros: { protein: '1g', carbs: '27g', fat: '0g', calories: '105' },
    },
    {
      id: 'josh-lunch',
      title: 'Four-Egg Sourdough Lunch',
      category: 'Lunch',
      prepTime: '10 min',
      servings: 1,
      difficulty: 'Easy',
      description:
        'Four scrambled eggs on sourdough, finished with cottage cheese or baked beans for an inexpensive protein-heavy lunch.',
      ingredients: [
        { item: 'Eggs', amount: '4', category: 'Protein', price: '£2.25 / 12 pack', pricePerServing: '£0.75' },
        { item: 'Sourdough bread', amount: '2 slices', category: 'Carbs', price: '£1.70 / loaf', pricePerServing: '£0.43' },
        { item: 'Cottage cheese or baked beans', amount: '100g', category: 'Protein', price: '£1.00 / tub or tin', pricePerServing: '£0.40' },
        { item: 'Butter or cooking oil', amount: '1 tsp', category: 'Cooking', price: '£1.80 / pack', pricePerServing: '£0.04' },
      ],
      instructions: [
        'Toast the sourdough.',
        'Crack four eggs into a bowl and whisk with a pinch of seasoning.',
        'Cook gently in a non-stick pan, stirring until the eggs are set.',
        'Serve over the toast with cottage cheese, or heat and add baked beans.',
      ],
      macros: { protein: '35g', carbs: '40g', fat: '25g', calories: '540' },
    },
    {
      id: 'josh-dinner',
      title: 'Chicken or Beef Veggie Pan',
      category: 'Dinner',
      prepTime: '25 min',
      servings: 2,
      difficulty: 'Easy',
      description:
        'A flexible weeknight dinner: chicken or beef, peppers, onion, garlic, frozen veg and a packet sauce.',
      ingredients: [
        { item: 'Chicken breast or lean beef mince', amount: '300g', category: 'Protein', price: '£4.50 / 500g', pricePerServing: '£1.35' },
        { item: 'Onion', amount: '1', category: 'Vegetables', price: '£1.00 / 1kg', pricePerServing: '£0.12' },
        { item: 'Red pepper', amount: '1', category: 'Vegetables', price: '£1.20 each', pricePerServing: '£0.60' },
        { item: 'Garlic', amount: '2 cloves', category: 'Flavour', price: '£0.60 / bulb', pricePerServing: '£0.08' },
        { item: 'Frozen mixed vegetables', amount: '300g', category: 'Vegetables', price: '£1.50 / 1kg', pricePerServing: '£0.23' },
        { item: 'Packet sauce', amount: '1 packet', category: 'Sauce', price: '£0.75 each', pricePerServing: '£0.38' },
      ],
      instructions: [
        'Dice the chicken, then cook the chicken or beef mince thoroughly in a large pan. Use a clean probe to check the centre reaches 70°C for at least 2 minutes.',
        'Add onion, red pepper and garlic; cook until softened.',
        'Cook the frozen vegetables as directed on the packaging until steaming hot.',
        'Stir in the packet sauce with the water stated on the pack and simmer until hot.',
        'Split between two bowls; serve with rice, pasta or potatoes if wanted.',
      ],
      macros: { protein: '38g', carbs: '25g', fat: '15g', calories: '390' },
    },
    {
      id: 'josh-dessert',
      title: 'Greek Yoghurt & Dark Chocolate',
      category: 'Dessert',
      prepTime: '5 min',
      servings: 1,
      difficulty: 'Easy',
      description:
        'Greek yoghurt with melted 85% dark chocolate: a high-protein dessert that still feels like a treat.',
      ingredients: [
        { item: 'Greek yoghurt', amount: '200g', category: 'Protein', price: '£1.45 / 500g', pricePerServing: '£0.58' },
        { item: '85% dark chocolate', amount: '20g', category: 'Treat', price: '£1.50 / 100g', pricePerServing: '£0.30' },
      ],
      instructions: [
        'Spoon the Greek yoghurt into a bowl.',
        'Break the dark chocolate into small pieces and melt gently in a microwave-safe bowl in short bursts.',
        'Drizzle the chocolate over the yoghurt and stir, or leave marbled on top.',
        'Eat straight away while the chocolate is still warm.',
      ],
      macros: { protein: '20g', carbs: '13g', fat: '14g', calories: '250' },
    },
    {
      id: 'josh-snacks',
      alternatives: true,
      title: 'Easy Healthy Protein Options',
      category: 'Snacks & quick lunches',
      prepTime: 'Varies',
      servings: 1,
      difficulty: 'Easy',
      description:
        'Keep straightforward protein staples on hand. Tesco Clubcard often has useful deals on chicken, beef and turkey, so it is handy to have one; look for sliced meats with a high meat percentage, such as 97% turkey slices.',
      ingredients: [
        { item: 'Tinned mackerel', amount: '1 tin', category: 'Protein & omega-3', price: '£0.90 each', pricePerServing: '£0.90' },
        { item: 'Chicken breast', amount: '150g portion', category: 'Lean protein', price: '£4.00 / 500g', pricePerServing: '£1.20' },
        { item: 'Turkey slices (97% meat)', amount: '100g pack', category: 'Lean protein', price: '£2.00 / pack', pricePerServing: '£2.00' },
        { item: 'Lidl Birchwood chicken legs (6-pack)', amount: '2 legs', category: 'Protein', price: 'Check in-store price', pricePerServing: '1/3 of pack' },
        { item: 'High-percentage guacamole dip', amount: '50g', category: 'Healthy fats', price: '£1.50 / pot', pricePerServing: '£0.38' },
        { item: 'Tinned tuna', amount: '1 tin', category: 'Lean protein', price: '£0.80 each', pricePerServing: '£0.80' },
        { item: 'Eggs', amount: '2 boiled eggs', category: 'Protein', price: '£2.25 / 12 pack', pricePerServing: '£0.38' },
        { item: 'Cottage cheese', amount: '150g', category: 'Protein', price: '£1.00 / 300g tub', pricePerServing: '£0.50' },
        { item: 'Beans or lentils', amount: '1/2 tin or portion', category: 'Plant protein & fibre', price: '£0.45 / tin', pricePerServing: '£0.23' },
        { item: 'Apple', amount: '1', category: 'Fruit', price: '£1.50 / 6 pack', pricePerServing: '£0.25' },
        { item: 'Banana', amount: '1', category: 'Fruit', price: '£1.10 / 6 pack', pricePerServing: '£0.18' },
      ],
      instructions: [
        'Keep tinned mackerel, tuna and beans at work or in the cupboard for fast protein options.',
        'Check Tesco Clubcard offers for protein deals on chicken, beef and turkey; cook chicken breast in batches for the fridge.',
        'For a quick Lidl lunch, roast or air-fry two chicken legs from the six-pack and serve with high-percentage guacamole. Check the thickest part away from bone reaches 70°C for at least 2 minutes.',
        'When buying sliced meat, choose options with a high meat percentage, such as 97% turkey slices.',
        'Boiled eggs, cottage cheese and lentils are other cheap, filling choices to rotate through.',
        'Pack apples and bananas ahead of time so the healthy choice is the easy choice.',
      ],
      macros: { protein: '23g+', carbs: '20g', fat: '14g', calories: '300' },
    },
  ];

  // Ingredient amounts describe the whole recipe. Cost and macros are per portion.
  const allMeals = [...joshDiet, ...recipes].filter((meal) => !meal.alternatives);
  const servingPence = (meal) => meal.ingredients.reduce(
    (total, ingredient) => total + Math.round(parseNum(ingredient.pricePerServing) * 100), 0
  );
  const servingPrice = (meal) => '£' + (servingPence(meal) / 100).toFixed(2);

  const parseNum = (str) => {
    const match = String(str || '0').match(/[\d.]+/);
    return match ? parseFloat(match[0]) : 0;
  };

  const toggleMealInPlan = (mealId) => {
    resetCopy();
    setSelectedMealIds((prev) =>
      prev.includes(mealId) ? prev.filter((id) => id !== mealId) : [...prev, mealId]
    );
  };

  const loadJoshFullDay = () => {
    resetCopy();
    setSelectedMealIds([
      'josh-breakfast',
      'josh-banana',
      'josh-lunch',
      'josh-dinner',
      'josh-dessert',
    ]);
  };

  const planTotals = allMeals
    .filter((m) => selectedMealIds.includes(m.id))
    .reduce(
      (acc, meal) => ({
        count: acc.count + 1,
        protein: acc.protein + parseNum(meal.macros.protein),
        carbs: acc.carbs + parseNum(meal.macros.carbs),
        fat: acc.fat + parseNum(meal.macros.fat),
        calories: acc.calories + parseNum(meal.macros.calories),
        pence: acc.pence + servingPence(meal),
        meals: [...acc.meals, meal],
      }),
      { count: 0, protein: 0, carbs: 0, fat: 0, calories: 0, pence: 0, meals: [] }
    );

  const copyShoppingList = async () => {
    if (planTotals.meals.length === 0) return;
    const lines = [
      `TURNERFROWN — DAILY SHOPPING LIST (~£${(planTotals.pence / 100).toFixed(2)}/day | ${Math.round(planTotals.protein)}g protein | ${Math.round(planTotals.calories)} kcal)`,
      '',
    ];
    planTotals.meals.forEach((meal) => {
      lines.push(`• ${meal.title} (${servingPrice(meal)} per serving, amounts below make ${meal.servings})`);
      meal.ingredients.forEach((ing) => {
        lines.push(`   - ${ing.item}: ${ing.amount}`);
      });
    });
    resetCopy();
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
    } catch {
      setManualList(lines.join('\n'));
      return;
    }
    setCopiedList(true);
    setTimeout(() => setCopiedList(false), 2500);
  };

  const nutritionTips = [
    {
      title: 'Drink Enough Water',
      description: "Water and other drinks count. Needs vary. Follow any fluid advice from your healthcare team. The log resets on reload.",
      icon: Droplets,
      accent: 'bg-sky-500/15 border-sky-500/30 text-sky-400',
    },
    {
      title: 'Get Decent Protein In',
      description: 'Aim to include a decent source of protein with your meals to keep you full and help recover from workouts.',
      icon: Zap,
      accent: 'bg-orange-500/15 border-orange-500/30 text-orange-400',
    },
    {
      title: 'Eat After Training',
      description: 'Having something with protein shortly after a workout helps you bounce back quicker.',
      icon: Clock,
      accent: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400',
    },
    {
      title: 'Keep It Simple',
      description: 'Mostly normal, whole foods from regular UK supermarkets — nothing expensive or complicated.',
      icon: ChefHat,
      accent: 'bg-amber-500/15 border-amber-500/30 text-amber-400',
    },
  ];

  const renderMealCard = (recipe, accentTheme) => {
    const isAdded = selectedMealIds.includes(recipe.id);
    const isGreen = accentTheme === 'green';

    return (
      <div
        key={recipe.id}
        className={`surface-card rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
          isAdded
            ? isGreen
              ? 'border-emerald-500/60 ring-1 ring-emerald-500/40'
              : 'border-amber-500/60 ring-1 ring-amber-500/40'
            : 'hover:border-white/20'
        }`}
      >
        <div>
          {/* Card Header */}
          <div
            className={`px-6 py-5 border-b border-white/[0.08] ${
              isGreen
                ? 'bg-gradient-to-r from-[#0E1E19] to-[#11171D]'
                : 'bg-gradient-to-r from-[#1E170E] to-[#13161D]'
            }`}
          >
            <div className="flex justify-between items-start gap-3">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <Badge
                    className={`font-mono text-[10px] uppercase tracking-wider border ${
                      isGreen
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                        : 'bg-amber-500/15 text-amber-300 border-amber-500/35'
                    }`}
                  >
                    {recipe.category}
                  </Badge>
                  {!recipe.alternatives && (
                    <Badge className="bg-white/10 text-white border border-white/15 font-mono text-[11px]">
                      {servingPrice(recipe)} / serving
                    </Badge>
                  )}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white leading-tight">
                  {recipe.title}
                </h3>
              </div>
              <div className="text-right font-mono text-[11px] text-slate-400 flex-shrink-0 space-y-1">
                <div className="flex items-center justify-end gap-1">
                  <Clock className="w-3 h-3 text-amber-400" />
                  {recipe.prepTime}
                </div>
                <div className="flex items-center justify-end gap-1">
                  <Users className="w-3 h-3 text-emerald-400" />
                  {recipe.servings} serving{recipe.servings > 1 ? 's' : ''}
                </div>
              </div>
            </div>
          </div>

          <div className="p-6">
            <p className="text-sm text-slate-400 mb-5 leading-relaxed">{recipe.description}</p>

            {recipe.alternatives ? (
              <p className="mb-5 text-sm text-amber-300">Choose one of these ideas. Portions vary, so this collection is excluded from the calculator.</p>
            ) : (
            <div className="mb-5">
              <h4 className="font-mono text-[11px] uppercase tracking-widest text-slate-400 mb-2">
                Macros per serving:
              </h4>
              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="rounded-xl bg-[#0B0E14] border border-white/[0.06] py-2 px-1">
                  <div className="font-mono text-sm font-bold text-white">{recipe.macros.calories}</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase">kcal</div>
                </div>
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 py-2 px-1">
                  <div className="font-mono text-sm font-bold text-emerald-300">{recipe.macros.protein}</div>
                  <div className="text-[10px] font-mono text-emerald-400/70 uppercase">Prot</div>
                </div>
                <div className="rounded-xl bg-[#0B0E14] border border-white/[0.06] py-2 px-1">
                  <div className="font-mono text-sm font-bold text-slate-200">{recipe.macros.carbs}</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase">Carbs</div>
                </div>
                <div className="rounded-xl bg-[#0B0E14] border border-white/[0.06] py-2 px-1">
                  <div className="font-mono text-sm font-bold text-slate-200">{recipe.macros.fat}</div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase">Fat</div>
                </div>
              </div>
            </div>

            )}
            {/* Ingredients / Method Tabs */}
            <Tabs defaultValue="ingredients" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-[#0B0E14] border border-white/[0.08] p-1 h-10 rounded-xl">
                <TabsTrigger
                  value="ingredients"
                  className="rounded-lg text-xs font-semibold data-[state=active]:bg-white/10 data-[state=active]:text-white text-slate-400"
                >
                  Ingredients
                </TabsTrigger>
                <TabsTrigger
                  value="instructions"
                  className="rounded-lg text-xs font-semibold data-[state=active]:bg-white/10 data-[state=active]:text-white text-slate-400"
                >
                  Method
                </TabsTrigger>
              </TabsList>

              <TabsContent value="ingredients" className="mt-3">
                <div tabIndex={0} className="space-y-2 max-h-52 overflow-y-auto pr-1">
                  {recipe.ingredients.map((ingredient, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between items-start gap-2 py-1.5 border-b border-white/[0.06]"
                    >
                      <div className="flex-1">
                        <span className="text-sm text-slate-200">{ingredient.item}</span>
                        {ingredient.price && (
                          <div className="text-[11px] font-mono text-slate-400">
                            {ingredient.price} • {ingredient.pricePerServing} per serving
                          </div>
                        )}
                      </div>
                      <span className="text-xs font-mono font-semibold text-amber-400 flex-shrink-0">
                        {ingredient.amount}
                      </span>
                    </div>
                  ))}
                  {!recipe.alternatives && (
                    <p className="text-xs text-emerald-300">Amounts make {recipe.servings} serving{recipe.servings === 1 ? '' : 's'}. Estimated cost per serving is {servingPrice(recipe)}.</p>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="instructions" className="mt-3">
                <ol tabIndex={0} className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
                  {recipe.instructions.map((step, idx) => (
                    <li key={idx} className="text-sm text-slate-300 flex gap-2.5 leading-relaxed">
                      <span className="bg-amber-500/15 text-amber-400 border border-amber-500/30 w-5 h-5 rounded-md flex items-center justify-center text-[11px] font-mono font-bold flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Add to Today's Fuel Button */}
        {!recipe.alternatives && <div className="px-6 pb-6">
          <Button
            aria-pressed={isAdded}
            onClick={() => toggleMealInPlan(recipe.id)}
            variant={isAdded ? 'default' : 'outline'}
            className={`w-full rounded-xl font-bold text-xs sm:text-sm py-5 transition-all ${
              isAdded
                ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                : 'border-white/15 bg-white/[0.04] hover:bg-white/10 text-white'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-4 h-4 mr-1.5" />
                Added to Today&apos;s Fuel Plan
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 mr-1.5 text-emerald-400" />
                Add to Today&apos;s Fuel Plan
              </>
            )}
          </Button>
        </div>}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#0A0C10]">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.06] bg-gradient-to-b from-[#0C1914] via-[#0B1210] to-[#0A0C10] py-16 lg:py-24">
        <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-emerald-500/12 rounded-full blur-3xl pointer-events-none" />

        <div className="relative container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto transition-all duration-700 animate-slide-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-emerald-300 mb-5">
              <Apple className="w-3.5 h-3.5" />
              Food &amp; Budget Prep
            </div>

            <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl font-extrabold uppercase leading-[0.9] tracking-tight text-white mb-6">
              <span className="text-gradient-fuel">NUTRITION</span>
            </h1>

            <p className="text-lg lg:text-2xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Straightforward food ideas for everyday life.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200">
                <ChefHat className="w-4 h-4 text-emerald-400" />
                <span>Simple Recipes</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>High Protein</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200">
                <Users className="w-4 h-4 text-sky-400" />
                <span>Everyday Meals</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nutrition Fundamentals + Interactive 4-Pint Hydration Tracker */}
      <section className="py-16 lg:py-20 border-b border-white/[0.06]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 max-w-6xl mx-auto">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400 block mb-2">
                A Few Basics
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white mb-2">
                Food <span className="text-gradient-fuel">Basics</span>
              </h2>
              <p className="text-slate-400 text-lg">
                A few straightforward food basics to keep in mind.
              </p>
            </div>

            {/* Fun Extra: Interactive 4-Pint Hydration Tracker */}
            <div className="surface-card rounded-2xl p-4 sm:p-5 flex flex-wrap items-center gap-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-sky-400">
                  Daily Water Check
                </div>
                <div className="text-sm font-semibold text-white mt-0.5">
                  {pintsLogged} UK pint{pintsLogged === 1 ? '' : 's'} logged
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4].map((pint) => {
                  const filled = pint <= pintsLogged;
                  return (
                    <button
                      key={pint}
                      aria-pressed={filled}
                      onClick={() => setPintsLogged(pint === pintsLogged ? pint - 1 : pint)}
                      className={`w-10 h-10 rounded-xl border flex flex-col items-center justify-center transition-all ${
                        filled
                          ? 'bg-sky-500/20 border-sky-400 text-sky-300 shadow-lg shadow-sky-500/10'
                          : 'bg-[#0B0E14] border-white/10 text-slate-400 hover:border-sky-500/40'
                      }`}
                      title={`Log pint ${pint}`}
                      aria-label={`Log ${pint}pt of water`}
                    >
                      <Droplets className={`w-4 h-4 ${filled ? 'fill-sky-400/40' : ''}`} />
                      <span className="text-[9px] font-mono">{pint}pt</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {nutritionTips.map((tip) => {
              const IconComponent = tip.icon;
              return (
                <div
                  key={tip.title}
                  className="surface-card surface-card-hover rounded-2xl p-6 text-left"
                >
                  <div
                    className={`w-12 h-12 mb-4 rounded-xl border flex items-center justify-center ${tip.accent}`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white mb-2">
                    {tip.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{tip.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Daily Fuel & UK Budget Dashboard + Meal Plans */}
      <section className="py-16 lg:py-20 bg-[#0C1017]">
        <div className="container mx-auto px-4">
          {/* Clever Interactive Daily Fuel & Budget Dashboard */}
          <div className="max-w-7xl mx-auto mb-12">
            <div className="surface-card rounded-2xl p-6 sm:p-7 border-emerald-500/25 relative overflow-hidden">
              <div className="absolute right-0 top-0 w-72 h-72 bg-emerald-500/10 blur-3xl pointer-events-none" />

              <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-400 mb-1">
                    <ShoppingCart className="w-3.5 h-3.5" />
                    Daily Meal &amp; Budget Calculator
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-white">
                    Today&apos;s Meals ({planTotals.count} meal{planTotals.count === 1 ? '' : 's'})
                  </h3>
                  <p className="text-sm text-slate-400 mt-1">
                    Totals count one serving of each selected meal. The shopping list shows full recipe quantities. Your checkout cost will depend on pack sizes.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    onClick={loadJoshFullDay}
                    className="rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/35 font-semibold"
                  >
                    <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                    Load Josh&apos;s Full Day
                  </Button>
                  <Button
                    size="sm"
                    onClick={copyShoppingList}
                    disabled={planTotals.count === 0}
                    className="rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold"
                  >
                    {copiedList ? (
                      <>
                        <Check className="w-3.5 h-3.5 mr-1.5" /> Shopping List Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 mr-1.5" /> Copy Shopping List
                      </>
                    )}
                  </Button>
                  {planTotals.count > 0 && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => { resetCopy(); setSelectedMealIds([]); }}
                      className="rounded-xl border-white/15 bg-white/5 hover:bg-white/10 text-slate-300"
                      aria-label="Clear selected meals"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  )}
                </div>
              </div>

              {manualList && (
                <label className="block mt-4 text-sm text-amber-300">
                  Automatic copy unavailable. Select the list below and copy it manually.
                  <textarea readOnly value={manualList} onFocus={(event) => event.target.select()} className="mt-2 w-full bg-slate-950 rounded-lg p-3 text-white" rows={6} />
                </label>
              )}
              {/* Totals Grid */}
              <div className="relative grid grid-cols-2 sm:grid-cols-5 gap-3 mt-6">
                <div className="rounded-xl bg-[#0B0E14] border border-emerald-500/30 p-3.5">
                  <div className="text-[11px] font-mono uppercase text-emerald-400">Est. Daily Cost</div>
                  <div className="font-mono text-2xl sm:text-3xl font-bold text-white mt-0.5">
                    £{(planTotals.pence / 100).toFixed(2)}
                  </div>
                </div>
                <div className="rounded-xl bg-[#0B0E14] border border-white/10 p-3.5">
                  <div className="text-[11px] font-mono uppercase text-slate-400">Total Protein</div>
                  <div className="font-mono text-2xl sm:text-3xl font-bold text-emerald-300 mt-0.5">
                    {Math.round(planTotals.protein)}g
                  </div>
                </div>
                <div className="rounded-xl bg-[#0B0E14] border border-white/10 p-3.5">
                  <div className="text-[11px] font-mono uppercase text-slate-400">Calories</div>
                  <div className="font-mono text-2xl sm:text-3xl font-bold text-amber-400 mt-0.5">
                    {Math.round(planTotals.calories)}
                  </div>
                </div>
                <div className="rounded-xl bg-[#0B0E14] border border-white/10 p-3.5">
                  <div className="text-[11px] font-mono uppercase text-slate-400">Carbs</div>
                  <div className="font-mono text-2xl sm:text-3xl font-bold text-slate-200 mt-0.5">
                    {Math.round(planTotals.carbs)}g
                  </div>
                </div>
                <div className="rounded-xl bg-[#0B0E14] border border-white/10 p-3.5 col-span-2 sm:col-span-1">
                  <div className="text-[11px] font-mono uppercase text-slate-400">Fat</div>
                  <div className="font-mono text-2xl sm:text-3xl font-bold text-slate-200 mt-0.5">
                    {Math.round(planTotals.fat)}g
                  </div>
                </div>
              </div>

              <p className="relative text-[11px] text-slate-400 mt-4 leading-relaxed">
                <strong className="text-slate-400">Personal meal ideas only — not medical or dietetic advice.</strong>{' '}
                These estimates are examples, not daily targets. Prices and nutrition vary by product and portion. Check the pack for cooking instructions, especially for frozen foods. See the <a className="text-amber-300 underline" href="https://www.gov.uk/government/publications/cooking-your-food/cooking-your-food">UK safe cooking guide</a>. Always check food labels for allergens and dietary needs, and consult a doctor or registered dietitian if you have health conditions.{' '}
                <Link href="/legal" className="text-amber-400/90 underline underline-offset-2">
                  Full disclaimer
                </Link>
                .
              </p>
            </div>
          </div>

          <Tabs defaultValue="josh" className="max-w-7xl mx-auto">
            <TabsList className="grid w-full max-w-xl mx-auto grid-cols-2 mb-12 h-14 p-1.5 rounded-2xl bg-[#12161D] border border-white/10">
              <TabsTrigger
                value="josh"
                className="rounded-xl text-sm sm:text-base font-bold data-[state=active]:bg-emerald-500 data-[state=active]:text-slate-950 text-slate-300"
              >
                Josh&apos;s Meals
              </TabsTrigger>
              <TabsTrigger
                value="power"
                className="rounded-xl text-sm sm:text-base font-bold data-[state=active]:bg-amber-500 data-[state=active]:text-slate-950 text-slate-300"
              >
                Power Meals
              </TabsTrigger>
            </TabsList>

            <TabsContent value="josh">
              <div className="animate-fade-in">
                <div className="text-center mb-12">
                  <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white mb-3">
                    Josh&apos;s <span className="text-gradient-fuel">Main Diet</span>
                  </h2>
                  <p className="text-base sm:text-lg text-slate-400 max-w-3xl mx-auto">
                    The simple, affordable meals Josh eats day to day. Prices are rough UK supermarket estimates and will vary by shop. These are personal meal ideas for busy lives, not individual nutrition advice.
                  </p>
                </div>

                <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-7">
                  {joshDiet.map((recipe) => renderMealCard(recipe, 'green'))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="power">
              <div className="animate-fade-in">
                <div className="text-center mb-12">
                  <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-white mb-3">
                    Power <span className="text-gradient">Recipes</span>
                  </h2>
                  <p className="text-base sm:text-lg text-slate-400 max-w-3xl mx-auto">
                    Simple meal ideas with example UK supermarket prices. Products and prices can change.
                  </p>
                </div>

                <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-7">
                  {recipes.map((recipe) => renderMealCard(recipe, 'amber'))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 lg:py-24 px-4">
        <div className="container mx-auto">
          <div className="relative rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-[#0E1E19] via-[#0E1517] to-[#0A0C10] p-8 sm:p-14 text-center overflow-hidden">
            <div className="absolute inset-0 bg-dot-pattern opacity-35 pointer-events-none" />
            <div className="relative max-w-3xl mx-auto">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase text-white mb-4">
                Start With One Meal
              </h2>
              <p className="text-lg sm:text-xl text-slate-300 mb-8">
                Start with a meal that works for your routine.
              </p>
              <Button asChild
                size="lg"
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-8 py-6 rounded-full shadow-lg shadow-emerald-500/20 text-base"
              >
                <a href="https://www.nutrition.org.uk/creating-a-healthy-diet/eating-healthily-on-a-budget/" target="_blank" rel="noopener noreferrer">
                  <Apple className="mr-2 w-5 h-5" />
                  Eating Well on a Budget
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
