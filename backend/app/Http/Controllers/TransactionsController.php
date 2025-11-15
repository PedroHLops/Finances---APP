<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use Exception;
use Illuminate\Http\Request;

class TransactionsController extends Controller
{

    /**
     * Display a listing of the resource.
     */
    public function index()
    {

        $transactions = Transaction::with('categoryData')->get();
        if (!$transactions) {
            return response()->json(['message' => 'Nenhuma transação encontrada'], 404);
        }

        return response()->json($transactions, 200);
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
                'value' => 'required|numeric',
                'type' => 'required|integer',
                'category_id' => 'required',
                'date' => 'required|date',
            ]);

            $validated['user_id'] = $request->user()->id;
            $transaction = Transaction::create($validated);
        } catch (Exception $e) {

            return response()->json(['message' => 'Erro ao criar transação: ' . $e->getMessage()], 500);
        }

        return response()->json($transaction, 201);

    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {

        $transaction = Transaction::with("categoryData")->find($id);
        if (!$transaction) {
            return response()->json(['message' => 'Transação não encontrada'], 404);
        }
        
        return response()->json($transaction, 200);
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

        $trasaction = Transaction::find($id);
        if (!$trasaction) {
            return response()->json(['message' => 'Transação não encontrada'], 404);
        }

        $validated = $request->validate([
            'description' => 'sometimes|required|string|max:255',
            'value' => 'sometimes|required|numeric',
            'type' => 'sometimes|required|integer',
            'category_id' => 'sometimes|required',
            'date' => 'sometimes|required|date',
        ]);
        $validated['user_id'] = $request->user()->id;
        
        $trasaction->update($request->all());
        return response()->json($validated, 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {

        $trasaction = Transaction::find($id);
        if (!$trasaction) {
            return response()->json(['message' => 'Transação não encontrada'], 404);
        }

        $trasaction->delete();
        return response()->json(['message' => 'Transação deletada com sucesso'], 210);
    }
}
