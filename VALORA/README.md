# VALORA — Online Boutique

A responsive luxury-minimalist fashion boutique homepage for men and women, built with HTML, CSS, JavaScript and Python Flask.

## Design direction
- Luxury minimalist layout
- Cream, black and gold palette
- Responsive desktop and mobile navigation
- Homepage hero, categories, product preview, benefits and footer

## Run locally

1. Install Python 3.10 or newer.
2. Open a terminal in this project folder.
3. Create and activate a virtual environment (recommended).
4. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

5. Start the Flask server:

   ```bash
   python app.py
   ```

6. Open `http://127.0.0.1:5000` in your browser.

## Project structure

```text
VALORA/
├── app.py
├── requirements.txt
├── README.md
├── templates/
│   └── index.html
└── static/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── app.js
    └── images/
        └── valora-hero.png
```

## Current scope

This is the first frontend design milestone. Product cards are sample content and the bag, wishlist and newsletter interactions are front-end demonstrations. Authentication, database-backed products, inventory, checkout, admin tools and real payment integration are planned for later milestones. Do not use this preview as a live store until those features and policies are implemented and tested.
