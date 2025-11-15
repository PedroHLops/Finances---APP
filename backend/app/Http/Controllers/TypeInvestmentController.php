<?php

namespace App\Http\Controllers;

use App\Models\TypeInvestment;
use Exception;
use Illuminate\Http\Request;

class TypeInvestmentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {

        $typeInvestments = TypeInvestment::all();
        if (!$typeInvestments) {
            return response()->json(['message' => 'Nenhum tipo de investimento encontrado'], 404);
        }

        return response()->json($typeInvestments, 200);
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
            $typeInvestment = TypeInvestment::create($validated);
        } catch (Exception $e) {
            return response()->json(['message' => 'Erro ao criar tipo de investimento: ' . $e->getMessage()], 500);
        }

        return response()->json($typeInvestment, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        
        $typeInvestment = TypeInvestment::find($id);
        if (!$typeInvestment) {
            return response()->json(['message' => 'Tipo de investimento não encontrado'], 404);
        }

        return response()->json($typeInvestment, 200);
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
        
        $typeInvestment = TypeInvestment::find($id);
        if (!$typeInvestment) {
            return response()->json(['message' => 'Tipo de investimento não encontrado'], 404);
        }
        $validated = $request->validate([
            'description' => 'sometimes|required|string|max:255',
            'color' => 'sometimes|required|string|max:7',
        ]);
        $validated['user_id'] = $request->user()->id;


        $typeInvestment->update($request->all());
        return response()->json($validated, 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        
        $typeInvestment = TypeInvestment::find($id);
        if (!$typeInvestment) {
            return response()->json(['message' => 'Tipo de investimento não encontrado'], 404);
        }

        $typeInvestment->delete();
        return response()->json(['message' => 'Tipo de investimento deletado com sucesso'], 210);
    }
}
