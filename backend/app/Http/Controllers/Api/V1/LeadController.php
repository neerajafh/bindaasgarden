<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreLeadRequest;
use App\Http\Resources\LeadResource;
use App\Models\Lead;
use Illuminate\Http\JsonResponse;

class LeadController extends Controller
{
    public function store(StoreLeadRequest $request): JsonResponse
    {
        $lead = Lead::query()->create([
            ...$request->validated(),
            'status' => 'new',
            'source' => $request->input('source', 'website'),
        ]);

        return (new LeadResource($lead))
            ->response()
            ->setStatusCode(201);
    }
}