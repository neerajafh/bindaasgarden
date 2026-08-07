<?php

namespace App\Filament\Resources;

use App\Filament\Resources\SettingResource\Pages;
use App\Models\Setting;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;

class SettingResource extends Resource
{
    protected static ?string $model = Setting::class;

    protected static ?string $navigationIcon = 'heroicon-o-cog-6-tooth';

    protected static ?string $navigationGroup = 'Settings';

    protected static ?int $navigationSort = 1;

    public static function form(Form $form): Form
    {
        return $form->schema([
            Forms\Components\TextInput::make('key')->required()->unique(ignoreRecord: true)->maxLength(255),
            Forms\Components\TextInput::make('label')->maxLength(255),
            Forms\Components\Select::make('group')->options([
                'general' => 'General',
                'seo' => 'SEO',
                'homepage' => 'Homepage',
                'theme' => 'Theme',
                'contact' => 'Contact',
                'social' => 'Social',
            ])->required()->default('general'),
            Forms\Components\Select::make('type')->options([
                'text' => 'Text',
                'textarea' => 'Textarea',
                'image' => 'Image',
                'color' => 'Color',
                'url' => 'URL',
                'json' => 'JSON',
            ])->required()->default('text'),
            Forms\Components\Textarea::make('value')->rows(4)->columnSpanFull(),
            Forms\Components\Textarea::make('description')->rows(2)->columnSpanFull(),
        ])->columns(2);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('key')->searchable()->sortable(),
                Tables\Columns\TextColumn::make('label'),
                Tables\Columns\TextColumn::make('group')->badge(),
                Tables\Columns\TextColumn::make('type'),
                Tables\Columns\TextColumn::make('value')->limit(40),
            ])
            ->filters([
                Tables\Filters\SelectFilter::make('group')->options([
                    'general' => 'General',
                    'seo' => 'SEO',
                    'homepage' => 'Homepage',
                    'theme' => 'Theme',
                    'contact' => 'Contact',
                    'social' => 'Social',
                ]),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListSettings::route('/'),
            'create' => Pages\CreateSetting::route('/create'),
            'edit' => Pages\EditSetting::route('/{record}/edit'),
        ];
    }
}
