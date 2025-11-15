<?php

namespace App\Http\Controllers;

use App\Models\investment;
use Exception;
use Illuminate\Http\Request;

class InvestmentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {

        $investments = Investment::with('investmentType')->get();
        if (!$investments) {
            return response()->json(['message' => 'Nenhuma transação encontrada'], 404);
        }

        return response()->json($investments, 200);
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
        
        try{
            $validated = $request->validate([
                'code' => 'required|string|max:10',
                'description' => 'required|string|max:255',
                'value' => 'required|numeric',
                'date' => 'required|date',
                'quantity' => 'required|integer',
                'type_id' => 'required|string|exists:investment_types,id',
            ]);

            $validated['user_id'] = $request->user()->id;
            $investment = Investment::create($validated);

        } catch (Exception $e) {

            return response()->json(['message' => 'Erro ao criar investimento: ' . $e->getMessage()], 500);
        }

        return response()->json($investment, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        
        $investment = Investment::with('investmentType')->find($id);
        if (!$investment) {
            return response()->json(['message' => 'Investimento não encontrado'], 404);
        }

        return response()->json($investment, 200);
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
        
        $investment = Investment::find($id);
        if (!$investment) {
            return response()->json(['message' => 'Investimento não encontrado'], 404);
        }

        $validated = $request->validate([
            'code' => 'sometimes|required|string|max:10',
            'description' => 'sometimes|required|string|max:255',
            'value' => 'sometimes|required|numeric',
            'date' => 'sometimes|required|date',
            'quantity' => 'sometimes|required|integer',
            'type_id' => 'sometimes|required|string|exists:investment_types,id',
        ]);
        $validated['user_id'] = $request->user()->id;
        
        $investment->update($request->all());
        return response()->json($validated, 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        
        $investment = Investment::find($id);
        if (!$investment) {
            return response()->json(['message' => 'Investimento não encontrado'], 404);
        }

        $investment->delete();
        return response()->json(['message' => 'Investimento deletado com sucesso'], 210);
    }
}
