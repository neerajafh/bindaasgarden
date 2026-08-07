<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin \App\Models\Testimonial */
class TestimonialResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'client_name' => $this->client_name,
            'client_title' => $this->client_title,
            'company' => $this->company,
            'content' => $this->content,
            'rating' => $this->rating,
            'avatar' => $this->avatar,
            'is_featured' => $this->is_featured,
            'sort_order' => $this->sort_order,
            'project' => new ProjectResource($this->whenLoaded('project')),
        ];
    }
}