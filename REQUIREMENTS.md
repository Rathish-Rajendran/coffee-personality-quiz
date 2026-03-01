# Coffee Personality Quiz - Requirements

## Overview
A personality quiz that recommends a coffee drink based on user responses. The quiz asks 6 questions and maps answers to personality types, then reveals the user's dominant personality with a matching coffee recommendation.

---

## Personality → Coffee Pairings

### 1. Bold Adventurer
**Coffee:** Double Espresso
**Tagline:** "You live for intensity"
**Description:** You're fearless, energetic, and always ready for the next challenge.

### 2. Sweet Enthusiast
**Coffee:** Caramel Latte
**Tagline:** "Life's too short for bitter"
**Description:** You find joy in the simple pleasures and believe everything's better with a little sweetness.

### 3. Social Butterfly
**Coffee:** Cappuccino
**Tagline:** "Coffee is better with company"
**Description:** You thrive on connections and conversations. Your energy comes from the people around you.

### 4. Artisan Snob
**Coffee:** Pour-Over, Single Origin
**Tagline:** "You know what you like"
**Description:** You appreciate quality, craftsmanship, and the finer details that others might miss.

---

## Quiz Logic

**Result Display:** Single recommendation only (not percentages)

**How it works:**
1. User answers 6 questions
2. Each answer maps to one of the 4 personalities
3. Quiz tallies which personality was selected most frequently
4. Display the winning personality with its coffee recommendation
5. In case of tie, pick the first one that appeared in the tied scores

---

## Visual Style

**Style Choice:** Warm & Cozy (Style 4)

**Design Elements:**
- Color palette: Earth tones (browns, tans, cream)
- Background: Gradient from warm brown to darker coffee brown
- Card background: Cream/beige with soft gradient
- Typography: Serif fonts (Georgia, Times New Roman)
- Border radius: Rounded corners (12-20px)
- Buttons: Coffee-toned gradients with gentle shadows
- Overall vibe: Inviting, comfortable, coffee-shop aesthetic

**Icons:** Yes - include icons next to each answer option

**Images:** Skip for now (can add later)

---

## Quiz Questions & Answer Mappings

### Question 1: If you could have any superpower, what would it be?
- ⚡ **Super strength** - Power through anything → **Bold Adventurer**
- 🍰 **Conjuring desserts** - Life needs more sweetness → **Sweet Enthusiast**
- 💬 **Mind reading** - Understanding people is everything → **Social Butterfly**
- 🎨 **Perfect memory** - Never forget a beautiful moment → **Artisan Snob**

### Question 2: What's your ideal Saturday morning?
- 🏃 **Early run then tackle my to-do list** → **Bold Adventurer**
- 🥞 **Sleeping in, then brunch with pancakes** → **Sweet Enthusiast**
- ☕ **Coffee shop hangout with friends** → **Social Butterfly**
- 📚 **Quiet reading with artisan pastry** → **Artisan Snob**

### Question 3: Pick a Netflix show:
- 🎬 **Action thriller** - Edge of my seat → **Bold Adventurer**
- 💕 **Rom-com** - Feel-good vibes → **Sweet Enthusiast**
- 📺 **Reality TV** - Love the drama and connections → **Social Butterfly**
- 🎭 **Prestige drama** - Complex storytelling → **Artisan Snob**

### Question 4: If you were a color, you'd be:
- 🔴 **Bold red** - Intense and passionate → **Bold Adventurer**
- 🌸 **Soft pink** - Warm and sweet → **Sweet Enthusiast**
- 🌈 **Bright yellow** - Sunny and social → **Social Butterfly**
- 🖤 **Deep charcoal** - Sophisticated and refined → **Artisan Snob**

### Question 5: Your travel style:
- 🧗 **Adventure sports and hiking** → **Bold Adventurer**
- 🏖️ **Beach resort with spa treatments** → **Sweet Enthusiast**
- 🎉 **City tours and meeting locals** → **Social Butterfly**
- 🍷 **Wine country, food tours, museums** → **Artisan Snob**

### Question 6: Desert island essential:
- 🔪 **Survival knife** - I'll figure it out → **Bold Adventurer**
- 🍫 **Unlimited chocolate** - Need my comfort → **Sweet Enthusiast**
- 📱 **Working phone** - Must stay connected → **Social Butterfly**
- 📖 **Rare first-edition book** - Quality over quantity → **Artisan Snob**

---

## Question Style
Mix of everything: pop culture, lifestyle preferences, and quirky/abstract questions

---

## Technical Notes

**Tech Stack:** HTML, CSS, JavaScript (vanilla - no frameworks)
**Pages Needed:**
1. Landing/intro page
2. Quiz page (questions displayed one at a time)
3. Results page (personality reveal + coffee recommendation)

**Features:**
- Smooth transitions between questions
- Progress indicator
- Results are shareable (nice formatting for screenshots)
- Responsive design (works on mobile and desktop)
