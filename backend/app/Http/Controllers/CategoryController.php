<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        
        $categories = Category::all();
        return response()->json($categories);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        
        try {
            $validated = $request->validate([
                'description' => 'required|string|max:255',
                'color' => 'required|string|max:7',
            ]);

            $validated['user_id'] = $request->user()->id;
            $category = Category::create($validated);
        } catch (\Exception $e) {

            return response()->json(['message' => 'Erro ao criar categoria: ' . $e->getMessage()], 500);
        }

        return response()->json($category, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {

        $category = Category::find($id);
        if (!$category) {
            return response()->json(['message' => 'Categoria não encontrada'], 404);
        }
        return response()->json($category);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        
        $category = Category::find($id);
        if (!$category) {
            return response()->json(['message' => 'Categoria não encontrada'], 404);
        }

        try {
            $validated = $request->validate([
                'description' => 'sometimes|required|string|max:255',
                'color' => 'sometimes|required|string|max:7',
            ]);

            $category->update($validated);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Erro ao atualizar categoria: ' . $e->getMessage()], 500);
        }

        return response()->json($category);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        
        $category = Category::find($id);
        if (!$category) {
            return response()->json(['message' => 'Categoria não encontrada'], 404);
        }

        try {
            $category->delete();
        } catch (\Exception $e) {
            return response()->json(['message' => 'Erro ao deletar categoria: ' . $e->getMessage()], 500);
        }

        return response()->json(['message' => 'Categoria deletada com sucesso']);
    }
}
