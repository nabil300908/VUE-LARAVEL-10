<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePostRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        return [
            'title' => 'sometimes|required|string|max:255',
            'content' => 'sometimes|required|string',
            // Only validate image when present in request
            'image' => 'sometimes|image|mimes:jpeg,jpg,png,gif|max:2048',
        ];
    }
}
