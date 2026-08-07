<?php

namespace App\Traits;

trait HasSeoFields
{
    public function initializeHasSeoFields(): void
    {
        $this->fillable = array_values(array_unique(array_merge($this->fillable ?? [], [
            'meta_title',
            'meta_description',
            'og_image',
            'slug',
        ])));
    }
}
