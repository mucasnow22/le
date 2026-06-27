import re

mapping = {
    'icon-cherry.png': 'cherry',
    'icon-bouquet.png': 'flower-2',
    'icon-hibiscus.png': 'flower',
    'icon-tulip.png': 'sprout',
    'icon-face.png': 'smile',
    'icon-arm.png': 'activity',
    'icon-belly.png': 'circle-dashed',
    'icon-waist.png': 'scissors',
    'icon-peach.png': 'apple',
    'icon-leg.png': 'footprints',
    'icon-stars.png': 'sparkles',
    'icon-broken-heart.png': 'heart-crack',
    'icon-stethoscope.png': 'stethoscope',
    'icon-people.png': 'users',
    'icon-calendar.png': 'calendar',
    'icon-sad.png': 'frown',
    'icon-neutral.png': 'meh',
    'icon-sparkles.png': 'sparkles',
    'icon-exhausted.png': 'frown',
    'icon-heart-red.png': 'heart',
    'icon-scale.png': 'scale',
    'icon-drop.png': 'droplet',
    'icon-lightning.png': 'zap',
    'icon-blossom.png': 'flower',
    'icon-receipt.png': 'receipt',
    'icon-moneybag.png': 'circle-dollar-sign',
    'icon-chart-down.png': 'trending-down',
    'icon-chocolate.png': 'coffee',
    'icon-clock.png': 'clock',
    'icon-angry.png': 'frown',
    'icon-neutral-flat.png': 'meh',
    'icon-happy.png': 'smile',
    'icon-building.png': 'building',
    'icon-house.png': 'home',
    'icon-family.png': 'users',
    'icon-running.png': 'activity',
    'icon-sleepy.png': 'moon',
    'icon-moon.png': 'moon',
    'icon-zzz.png': 'cloud-moon',
    'icon-heart-eyes.png': 'heart',
    'icon-star-eyes.png': 'star',
    'icon-thinking.png': 'help-circle'
}

with open('../index.html', 'r', encoding='utf-8') as f:
    content = f.read()

def repl(match):
    img_name = match.group(1)
    lucide_icon = mapping.get(img_name, 'check-circle')
    return f'<i data-lucide=\"{lucide_icon}\" class=\"option-icon\" style=\"color: var(--primary-orange);\"></i>'

pattern = r'<img src=\"assets/images/icons/([^\"]+)\" alt=\"Icon\" class=\"option-icon placeholder-icon\">'
new_content = re.sub(pattern, repl, content)

if 'lucide@latest' not in new_content:
    new_content = new_content.replace('</body>', '<script src=\"https://unpkg.com/lucide@latest\"></script>\\n    <script>lucide.createIcons();</script>\\n</body>')

with open('../index.html', 'w', encoding='utf-8') as f:
    f.write(new_content)

print('Icons replaced!')
