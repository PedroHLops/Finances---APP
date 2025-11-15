<?php

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\InvestmentController;
use App\Http\Controllers\TransactionsController;
use App\Http\Controllers\TypeInvestmentController;
use App\Models\User;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use Illuminate\Foundation\Auth\EmailVerificationRequest;
use Illuminate\Http\Request;

// Rotas públicas / autenticação
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/forgotPassword', [AuthController::class, 'forgotPassword']);
Route::post('/reset-password', [AuthController::class, 'resetPassword']);


// ✅ Verificação de e-mail precisa estar fora do grupo protegido
Route::get('/email/verify/{id}/{hash}', function ($id, $hash, Request $request) {
    // Encontra o usuário pelo UUID
    $user = User::find($id);
    
    if (!$user) {
        return response()->json(['message' => 'Usuário não encontrado'], 404);
    }

    // Verifica se o hash é válido
    if (!hash_equals($hash, sha1($user->getEmailForVerification()))) {
        return response()->json(['message' => 'Link de verificação inválido'], 403);
    }

    // Marca o e-mail como verificado
    if (!$user->hasVerifiedEmail()) {
        $user->markEmailAsVerified();
    }

    return response()->json(['message' => 'E-mail verificado com sucesso!']);
})->name('verification.verify');

// Rotas protegidas por Sanctum
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // Enviar novo link de verificação
    Route::post('/email/verification-notification', function (Request $request) {
        $request->user()->sendEmailVerificationNotification();
        return response()->json(['message' => 'Link de verificação enviado']);
    });
});



Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource('/transactions', TransactionsController::class);
    Route::apiResource('/categories', CategoryController::class);
    Route::apiResource('/investments', InvestmentController::class);
    Route::apiResource('/typeInvestments', TypeInvestmentController::class);
});


// Rota fallback para capturar todas as requisições não definidas
Route::fallback(function () {
    return response()->json([
        'error' => 'Rota não encontrada',
        'path' => request()->path()
    ], 404);
});
