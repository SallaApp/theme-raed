<?php

use Twig\Environment;
use Twig\Loader\ArrayLoader;
use Twig\TwigFilter;
use Twig\TwigFunction;

require getenv('TWIG_AUTOLOAD');

// Keep the real Twig inheritance and stub only unrelated storefront services.
function viewSource(string $path): string
{
    $source = file_get_contents(__DIR__ . "/../../src/views/$path.twig");
    return preg_replace('/{%\s*(?:hook|component)\s+.*?%}/s', '', $source);
}

$twig = new Environment(new ArrayLoader([
    'footer' => viewSource('components/footer/footer'),
    'layouts.master' => viewSource('layouts/master'),
    'product.single' => viewSource('pages/product/single'),
    'pages.partials.product.options' => '',
    'index' => '{% extends "layouts.master" %}',
]));
foreach (['asset', 'cdn', 'money'] as $filter) {
    $twig->addFilter(new TwigFilter($filter, static fn ($value) => $value));
}
foreach (['trans', 'pluralize', 'link'] as $function) {
    $twig->addFunction(new TwigFunction($function, static fn ($key) => $key));
}

$settings = new class(json_decode($argv[1], true, 512, JSON_THROW_ON_ERROR)) {
    public function __construct(private array $values) {}

    public function get(string $key, mixed $default = null): mixed
    {
        return $this->values[$key] ?? $default;
    }

    public function set(string $key, mixed $value): void
    {
        $this->values[$key] = $value;
    }

    public function toArray(): array
    {
        return $this->values;
    }
};

echo $twig->render($argv[2], [
    'store' => json_decode($argv[3] ?? '{}', true, 512, JSON_THROW_ON_ERROR),
    'theme' => ['settings' => $settings],
    'page' => ['slug' => $argv[2]],
    'product' => ['id' => 1, 'type' => 'product', 'description' => '', 'images' => []],
]);
