<?php

namespace Database\Seeders;

use App\Models\BlogCategory;
use App\Models\BlogPost;
use App\Models\Booking;
use App\Models\Client;
use App\Models\ContactMessage;
use App\Models\Lead;
use App\Models\Plant;
use App\Models\Product;
use App\Models\ProductCategory;
use App\Models\Project;
use App\Models\ProjectCategory;
use App\Models\ProjectImage;
use App\Models\Service;
use App\Models\Setting;
use App\Models\TeamMember;
use App\Models\Testimonial;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $admin = User::factory()->create([
            'name' => 'Bindaas Admin',
            'email' => 'admin@bindaasgarden.com',
            'password' => 'password',
        ]);

        $this->seedSettings();
        $services = $this->seedServices();
        $projectCategories = $this->seedProjectCategories();
        $projects = $this->seedProjects($projectCategories);
        $productCategories = $this->seedProductCategories();
        $this->seedProducts($productCategories);
        $this->seedPlants();
        $blogCategories = $this->seedBlogCategories();
        $this->seedBlogPosts($blogCategories, $admin);
        $this->seedTestimonials($projects);
        $this->seedTeamMembers();
        $this->seedClients();
        $this->seedLeads($admin);
        $this->seedBookings($services);
        $this->seedContactMessages();
    }

    protected function seedSettings(): void
    {
        $settings = [
            ['key' => 'site_name', 'value' => 'Bindaas Garden', 'group' => 'general', 'type' => 'text', 'label' => 'Site Name'],
            ['key' => 'tagline', 'value' => 'Bring Nature Into Your Life', 'group' => 'general', 'type' => 'text', 'label' => 'Tagline'],
            ['key' => 'contact_email', 'value' => 'hello@bindaasgarden.com', 'group' => 'contact', 'type' => 'text', 'label' => 'Contact Email'],
            ['key' => 'contact_phone', 'value' => '+91 98765 43210', 'group' => 'contact', 'type' => 'text', 'label' => 'Contact Phone'],
            ['key' => 'contact_address', 'value' => 'Green Valley Road, Pune, Maharashtra, India', 'group' => 'contact', 'type' => 'textarea', 'label' => 'Address'],
            ['key' => 'whatsapp_number', 'value' => '+919876543210', 'group' => 'contact', 'type' => 'text', 'label' => 'WhatsApp'],
            ['key' => 'seo_default_title', 'value' => 'Bindaas Garden | Luxury Landscaping & Plant Care', 'group' => 'seo', 'type' => 'text', 'label' => 'Default SEO Title'],
            ['key' => 'seo_default_description', 'value' => 'Bindaas Garden designs and maintains luxury landscapes, terrace gardens, indoor plants, and corporate green spaces across India.', 'group' => 'seo', 'type' => 'textarea', 'label' => 'Default SEO Description'],
            ['key' => 'seo_og_image', 'value' => 'settings/og-default.jpg', 'group' => 'seo', 'type' => 'image', 'label' => 'Default OG Image'],
            ['key' => 'homepage_hero_title', 'value' => 'Bring Nature Into Your Life', 'group' => 'homepage', 'type' => 'text', 'label' => 'Hero Title'],
            ['key' => 'homepage_hero_subtitle', 'value' => 'Luxury landscaping, living gardens, and curated plant experiences crafted by Bindaas Garden.', 'group' => 'homepage', 'type' => 'textarea', 'label' => 'Hero Subtitle'],
            ['key' => 'homepage_hero_image', 'value' => 'homepage/hero.jpg', 'group' => 'homepage', 'type' => 'image', 'label' => 'Hero Image'],
            ['key' => 'homepage_cta_label', 'value' => 'Book a Consultation', 'group' => 'homepage', 'type' => 'text', 'label' => 'CTA Label'],
            ['key' => 'theme_primary_color', 'value' => '#2F5D50', 'group' => 'theme', 'type' => 'color', 'label' => 'Primary Color'],
            ['key' => 'theme_accent_color', 'value' => '#C4A35A', 'group' => 'theme', 'type' => 'color', 'label' => 'Accent Color'],
            ['key' => 'social_instagram', 'value' => 'https://instagram.com/bindaasgarden', 'group' => 'social', 'type' => 'url', 'label' => 'Instagram'],
            ['key' => 'social_facebook', 'value' => 'https://facebook.com/bindaasgarden', 'group' => 'social', 'type' => 'url', 'label' => 'Facebook'],
            ['key' => 'social_youtube', 'value' => 'https://youtube.com/@bindaasgarden', 'group' => 'social', 'type' => 'url', 'label' => 'YouTube'],
        ];

        foreach ($settings as $setting) {
            Setting::query()->create($setting);
        }
    }

    protected function seedServices()
    {
        $services = [
            ['title' => 'Landscape Design', 'short_description' => 'Bespoke outdoor spaces designed for beauty and living.', 'price_from' => 75000, 'is_featured' => true],
            ['title' => 'Garden Maintenance', 'short_description' => 'Seasonal care plans that keep gardens thriving year-round.', 'price_from' => 4999, 'is_featured' => true],
            ['title' => 'Plant Rental', 'short_description' => 'Styled plant rentals for events, offices, and residences.', 'price_from' => 2999, 'is_featured' => false],
            ['title' => 'Indoor Plants', 'short_description' => 'Curated indoor plant styling for healthier interiors.', 'price_from' => 1999, 'is_featured' => true],
            ['title' => 'Outdoor Plants', 'short_description' => 'Hardy outdoor collections tailored to climate and soil.', 'price_from' => 2499, 'is_featured' => false],
            ['title' => 'Kitchen Garden', 'short_description' => 'Edible gardens designed for fresh herbs and vegetables.', 'price_from' => 8999, 'is_featured' => true],
            ['title' => 'Vertical Garden', 'short_description' => 'Living walls that transform compact spaces into green sanctuaries.', 'price_from' => 24999, 'is_featured' => true],
            ['title' => 'Irrigation', 'short_description' => 'Smart irrigation systems for efficient, consistent watering.', 'price_from' => 14999, 'is_featured' => false],
            ['title' => 'Garden Lighting', 'short_description' => 'Ambient lighting that elevates evening garden ambience.', 'price_from' => 18999, 'is_featured' => false],
            ['title' => 'Lawn Development', 'short_description' => 'Lush lawns built with premium turf and soil preparation.', 'price_from' => 19999, 'is_featured' => false],
            ['title' => 'Terrace Garden', 'short_description' => 'Rooftop gardens engineered for weight, drainage, and beauty.', 'price_from' => 34999, 'is_featured' => true],
            ['title' => 'Corporate Plantation', 'short_description' => 'Workplace greenery programs for offices and campuses.', 'price_from' => 29999, 'is_featured' => false],
            ['title' => 'Plant Doctor', 'short_description' => 'Expert diagnosis and recovery plans for struggling plants.', 'price_from' => 1499, 'is_featured' => false],
            ['title' => 'Garden Consultancy', 'short_description' => 'Professional guidance for design, care, and long-term planning.', 'price_from' => 3999, 'is_featured' => true],
        ];

        $created = collect();

        foreach ($services as $index => $service) {
            $created->push(Service::query()->create([
                ...$service,
                'slug' => Str::slug($service['title']),
                'description' => $service['short_description'] . ' At Bindaas Garden, every project is crafted with horticultural expertise, elegant design, and lasting craftsmanship.',
                'icon' => 'heroicon-o-sparkles',
                'image' => 'services/' . Str::slug($service['title']) . '.jpg',
                'features' => ['Site assessment', 'Custom design', 'Premium materials', 'Aftercare support'],
                'is_active' => true,
                'sort_order' => $index + 1,
                'meta_title' => $service['title'] . ' | Bindaas Garden',
                'meta_description' => $service['short_description'],
                'og_image' => 'services/' . Str::slug($service['title']) . '-og.jpg',
            ]));
        }

        return $created;
    }

    protected function seedProjectCategories()
    {
        $categories = [
            'Residential Gardens',
            'Terrace Gardens',
            'Corporate Landscapes',
            'Vertical Gardens',
            'Luxury Estates',
        ];

        return collect($categories)->map(function (string $name, int $index) {
            return ProjectCategory::query()->create([
                'name' => $name,
                'slug' => Str::slug($name),
                'description' => "Signature {$name} projects by Bindaas Garden.",
                'image' => 'project-categories/' . Str::slug($name) . '.jpg',
                'is_active' => true,
                'sort_order' => $index + 1,
                'meta_title' => "{$name} | Bindaas Garden Projects",
                'meta_description' => "Explore {$name} crafted by Bindaas Garden.",
            ]);
        });
    }

    protected function seedProjects($categories)
    {
        $projects = [
            ['title' => 'Serene Courtyard Residence', 'location' => 'Koregaon Park, Pune', 'client_name' => 'Mehta Family'],
            ['title' => 'Skyline Terrace Oasis', 'location' => 'Bandra West, Mumbai', 'client_name' => 'Kapoor Residence'],
            ['title' => 'Tech Park Green Campus', 'location' => 'Hinjewadi, Pune', 'client_name' => 'Nimbus Technologies'],
            ['title' => 'Living Wall Atrium', 'location' => 'Indiranagar, Bengaluru', 'client_name' => 'Orchid Boutique Hotel'],
            ['title' => 'Estate Lawn & Water Garden', 'location' => 'Lonavala', 'client_name' => 'Singh Estate'],
            ['title' => 'Minimalist Indoor Jungle', 'location' => 'Jubilee Hills, Hyderabad', 'client_name' => 'Reddy Apartment'],
        ];

        $created = collect();

        foreach ($projects as $index => $project) {
            $record = Project::query()->create([
                'project_category_id' => $categories[$index % $categories->count()]->id,
                'title' => $project['title'],
                'slug' => Str::slug($project['title']),
                'short_description' => 'A luxury landscape project blending native planting with refined outdoor living.',
                'description' => 'Bindaas Garden transformed this space with layered planting, soft lighting, and sustainable irrigation. The design balances seasonal blooms, evergreen structure, and inviting pathways for everyday use.',
                'location' => $project['location'],
                'client_name' => $project['client_name'],
                'completed_at' => now()->subMonths(rand(1, 24))->toDateString(),
                'cover_image' => 'projects/' . Str::slug($project['title']) . '.jpg',
                'is_featured' => $index < 4,
                'is_active' => true,
                'sort_order' => $index + 1,
                'meta_title' => $project['title'] . ' | Bindaas Garden',
                'meta_description' => 'Project showcase: ' . $project['title'] . ' by Bindaas Garden.',
            ]);

            foreach (range(1, 3) as $imageIndex) {
                ProjectImage::query()->create([
                    'project_id' => $record->id,
                    'image' => 'projects/gallery/' . Str::slug($project['title']) . "-{$imageIndex}.jpg",
                    'caption' => "View {$imageIndex} of {$project['title']}",
                    'sort_order' => $imageIndex,
                ]);
            }

            $created->push($record);
        }

        return $created;
    }

    protected function seedProductCategories()
    {
        $categories = ['Planters & Pots', 'Garden Tools', 'Soil & Nutrients', 'Outdoor Decor', 'Irrigation Kits'];

        return collect($categories)->map(function (string $name, int $index) {
            return ProductCategory::query()->create([
                'name' => $name,
                'slug' => Str::slug($name),
                'description' => "Premium {$name} selected by Bindaas Garden specialists.",
                'image' => 'product-categories/' . Str::slug($name) . '.jpg',
                'is_active' => true,
                'sort_order' => $index + 1,
                'meta_title' => "{$name} | Bindaas Garden Shop",
                'meta_description' => "Shop {$name} from Bindaas Garden.",
            ]);
        });
    }

    protected function seedProducts($categories): void
    {
        $products = [
            ['name' => 'Terracotta Statement Planter', 'price' => 2499, 'sale_price' => 1999],
            ['name' => 'Ceramic Indoor Pot Set', 'price' => 1899, 'sale_price' => null],
            ['name' => 'Premium Potting Mix 20kg', 'price' => 899, 'sale_price' => 749],
            ['name' => 'Organic Neem Cake Fertilizer', 'price' => 499, 'sale_price' => null],
            ['name' => 'Stainless Pruning Shears', 'price' => 1299, 'sale_price' => 999],
            ['name' => 'Drip Irrigation Starter Kit', 'price' => 3499, 'sale_price' => 2999],
            ['name' => 'Solar Garden Path Lights', 'price' => 2799, 'sale_price' => null],
            ['name' => 'Handcrafted Garden Bench', 'price' => 12999, 'sale_price' => 11499],
        ];

        foreach ($products as $index => $product) {
            Product::query()->create([
                'product_category_id' => $categories[$index % $categories->count()]->id,
                'name' => $product['name'],
                'slug' => Str::slug($product['name']),
                'short_description' => 'A Bindaas Garden curated product for refined outdoor living.',
                'description' => $product['name'] . ' is selected for durability, design quality, and everyday garden performance.',
                'sku' => 'BG-' . strtoupper(Str::random(6)),
                'price' => $product['price'],
                'sale_price' => $product['sale_price'],
                'stock' => rand(10, 120),
                'image' => 'products/' . Str::slug($product['name']) . '.jpg',
                'gallery' => [],
                'is_featured' => $index < 4,
                'is_active' => true,
                'sort_order' => $index + 1,
                'meta_title' => $product['name'] . ' | Bindaas Garden',
                'meta_description' => 'Buy ' . $product['name'] . ' from Bindaas Garden.',
            ]);
        }
    }

    protected function seedPlants(): void
    {
        $plants = [
            ['name' => 'Monstera Deliciosa', 'scientific_name' => 'Monstera deliciosa', 'care_level' => 'Easy', 'light_requirement' => 'Bright Indirect', 'water_requirement' => 'Moderate', 'price' => 1299],
            ['name' => 'Snake Plant', 'scientific_name' => 'Sansevieria trifasciata', 'care_level' => 'Easy', 'light_requirement' => 'Low', 'water_requirement' => 'Low', 'price' => 799],
            ['name' => 'Fiddle Leaf Fig', 'scientific_name' => 'Ficus lyrata', 'care_level' => 'Moderate', 'light_requirement' => 'Bright Indirect', 'water_requirement' => 'Moderate', 'price' => 2499],
            ['name' => 'Areca Palm', 'scientific_name' => 'Dypsis lutescens', 'care_level' => 'Easy', 'light_requirement' => 'Medium', 'water_requirement' => 'Moderate', 'price' => 1899],
            ['name' => 'Peace Lily', 'scientific_name' => 'Spathiphyllum wallisii', 'care_level' => 'Easy', 'light_requirement' => 'Low', 'water_requirement' => 'High', 'price' => 899],
            ['name' => 'Jade Plant', 'scientific_name' => 'Crassula ovata', 'care_level' => 'Easy', 'light_requirement' => 'Full Sun', 'water_requirement' => 'Low', 'price' => 699],
            ['name' => 'Bird of Paradise', 'scientific_name' => 'Strelitzia reginae', 'care_level' => 'Moderate', 'light_requirement' => 'Bright Indirect', 'water_requirement' => 'Moderate', 'price' => 2999],
            ['name' => 'Money Plant Golden', 'scientific_name' => 'Epipremnum aureum', 'care_level' => 'Easy', 'light_requirement' => 'Medium', 'water_requirement' => 'Moderate', 'price' => 499],
            ['name' => 'Rubber Plant', 'scientific_name' => 'Ficus elastica', 'care_level' => 'Easy', 'light_requirement' => 'Bright Indirect', 'water_requirement' => 'Moderate', 'price' => 1499],
            ['name' => 'Lavender', 'scientific_name' => 'Lavandula angustifolia', 'care_level' => 'Moderate', 'light_requirement' => 'Full Sun', 'water_requirement' => 'Low', 'price' => 599],
        ];

        foreach ($plants as $index => $plant) {
            Plant::query()->create([
                ...$plant,
                'slug' => Str::slug($plant['name']),
                'short_description' => 'A beautiful addition to homes and gardens from Bindaas Garden.',
                'description' => $plant['name'] . ' thrives with attentive care and elevates any living space with natural texture and calm.',
                'image' => 'plants/' . Str::slug($plant['name']) . '.jpg',
                'gallery' => [],
                'is_featured' => $index < 5,
                'is_active' => true,
                'sort_order' => $index + 1,
                'meta_title' => $plant['name'] . ' | Bindaas Garden Plants',
                'meta_description' => 'Discover ' . $plant['name'] . ' at Bindaas Garden.',
            ]);
        }
    }

    protected function seedBlogCategories()
    {
        $categories = ['Garden Design', 'Plant Care', 'Seasonal Tips', 'Sustainability'];

        return collect($categories)->map(function (string $name, int $index) {
            return BlogCategory::query()->create([
                'name' => $name,
                'slug' => Str::slug($name),
                'description' => "{$name} articles from Bindaas Garden experts.",
                'is_active' => true,
                'sort_order' => $index + 1,
                'meta_title' => "{$name} | Bindaas Garden Blog",
                'meta_description' => "Read {$name} insights from Bindaas Garden.",
            ]);
        });
    }

    protected function seedBlogPosts($categories, User $author): void
    {
        $posts = [
            'How to Design a Low-Maintenance Luxury Garden',
            '5 Indoor Plants That Thrive in Indian Apartments',
            'Terrace Garden Essentials for Monsoon Season',
            'Creating a Productive Kitchen Garden at Home',
            'Why Vertical Gardens Are Perfect for Compact Homes',
            'A Seasonal Guide to Lawn Care in Western India',
        ];

        foreach ($posts as $index => $title) {
            BlogPost::query()->create([
                'blog_category_id' => $categories[$index % $categories->count()]->id,
                'user_id' => $author->id,
                'title' => $title,
                'slug' => Str::slug($title),
                'excerpt' => 'Expert landscaping advice from the Bindaas Garden team.',
                'content' => "<p>{$title}</p><p>At Bindaas Garden, we believe every outdoor and indoor space can become a living sanctuary. This guide shares practical design and plant-care strategies used across our luxury projects.</p><p>From soil preparation to seasonal watering rhythms, thoughtful planning creates gardens that look effortless and stay healthy for years.</p>",
                'cover_image' => 'blog/' . Str::slug($title) . '.jpg',
                'published_at' => now()->subDays($index * 7),
                'is_featured' => $index < 3,
                'is_active' => true,
                'meta_title' => $title . ' | Bindaas Garden',
                'meta_description' => $title . ' — insights from Bindaas Garden.',
            ]);
        }
    }

    protected function seedTestimonials($projects): void
    {
        $items = [
            ['client_name' => 'Ananya Mehta', 'client_title' => 'Homeowner', 'company' => 'Private Residence', 'content' => 'Bindaas Garden turned our courtyard into a calm green retreat. The detailing and plant selection are exceptional.'],
            ['client_name' => 'Rohan Kapoor', 'client_title' => 'Director', 'company' => 'Kapoor Homes', 'content' => 'Our terrace now feels like a boutique resort. Professional, creative, and reliable from concept to completion.'],
            ['client_name' => 'Priya Nair', 'client_title' => 'Facilities Head', 'company' => 'Nimbus Technologies', 'content' => 'They delivered a corporate landscape that impresses visitors and is easy for our team to maintain.'],
            ['client_name' => 'Kabir Singh', 'client_title' => 'Estate Owner', 'company' => 'Singh Estate', 'content' => 'The lawn, lighting, and water features exceeded expectations. Truly luxury landscaping done right.'],
            ['client_name' => 'Neha Reddy', 'client_title' => 'Interior Stylist', 'company' => 'Studio NR', 'content' => 'Their indoor plant curation completely elevated our apartment interiors. Highly recommend Plant Doctor visits too.'],
        ];

        foreach ($items as $index => $item) {
            Testimonial::query()->create([
                ...$item,
                'rating' => 5,
                'avatar' => 'testimonials/' . Str::slug($item['client_name']) . '.jpg',
                'project_id' => $projects[$index % $projects->count()]->id,
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => $index + 1,
            ]);
        }
    }

    protected function seedTeamMembers(): void
    {
        $members = [
            ['name' => 'Arjun Deshmukh', 'role' => 'Founder & Lead Landscape Designer'],
            ['name' => 'Meera Joshi', 'role' => 'Senior Horticulturist'],
            ['name' => 'Vikram Shah', 'role' => 'Project Manager'],
            ['name' => 'Sana Quereshi', 'role' => 'Plant Specialist'],
            ['name' => 'Dev Patel', 'role' => 'Garden Consultant'],
        ];

        foreach ($members as $index => $member) {
            TeamMember::query()->create([
                'name' => $member['name'],
                'slug' => Str::slug($member['name']),
                'role' => $member['role'],
                'bio' => $member['name'] . ' brings years of experience crafting refined landscapes and living plant environments with Bindaas Garden.',
                'email' => Str::slug($member['name'], '.') . '@bindaasgarden.com',
                'phone' => '+91 98' . rand(10000000, 99999999),
                'image' => 'team/' . Str::slug($member['name']) . '.jpg',
                'social_links' => [
                    'linkedin' => 'https://linkedin.com/in/' . Str::slug($member['name']),
                    'instagram' => 'https://instagram.com/' . Str::slug($member['name']),
                ],
                'is_active' => true,
                'sort_order' => $index + 1,
            ]);
        }
    }

    protected function seedClients(): void
    {
        $clients = [
            ['name' => 'Nimbus Technologies', 'industry' => 'Corporate'],
            ['name' => 'Orchid Boutique Hotel', 'industry' => 'Hospitality'],
            ['name' => 'Greenfield Realty', 'industry' => 'Real Estate'],
            ['name' => 'Lotus International School', 'industry' => 'Education'],
            ['name' => 'Aurora Residences', 'industry' => 'Residential'],
            ['name' => 'Vista Hospitality Group', 'industry' => 'Hospitality'],
        ];

        foreach ($clients as $index => $client) {
            Client::query()->create([
                'name' => $client['name'],
                'logo' => 'clients/' . Str::slug($client['name']) . '.png',
                'website' => 'https://example.com/' . Str::slug($client['name']),
                'industry' => $client['industry'],
                'is_featured' => true,
                'is_active' => true,
                'sort_order' => $index + 1,
            ]);
        }
    }

    protected function seedLeads(User $admin): void
    {
        Lead::factory()->count(8)->create([
            'assigned_to' => $admin->id,
            'status' => 'new',
        ]);
    }

    protected function seedBookings($services): void
    {
        foreach (range(1, 6) as $i) {
            Booking::factory()->create([
                'service_id' => $services->random()->id,
                'status' => 'pending',
            ]);
        }
    }

    protected function seedContactMessages(): void
    {
        ContactMessage::factory()->count(5)->create([
            'status' => 'new',
        ]);
    }
}
