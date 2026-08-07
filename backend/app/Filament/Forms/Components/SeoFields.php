<?php

namespace App\Filament\Forms\Components;

use Filament\Forms;

class SeoFields
{
    public static function make(): array
    {
        return [
            Forms\Components\Section::make('SEO')
                ->schema([
                    Forms\Components\TextInput::make('meta_title')->maxLength(255)->columnSpanFull(),
                    Forms\Components\Textarea::make('meta_description')->rows(3)->columnSpanFull(),
                    Forms\Components\TextInput::make('og_image')
                        ->label('OG Image Path')
                        ->helperText('Storage path, e.g. blog/post-og.jpg')
                        ->maxLength(255)
                        ->columnSpanFull(),
                ])
                ->collapsed()
                ->columns(2),
        ];
    }
}
