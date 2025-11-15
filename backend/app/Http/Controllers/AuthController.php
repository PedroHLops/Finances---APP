<?php

namespace App\Http\Controllers;

use App\Notifications\ResetPasswordNotification;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Password;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        // Force JSON request
        $request->headers->set('Accept', 'application/json');

        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8|max:64',
        ]);

        try {
            $user = User::create([
                'name' => $request->name,
                'email' => $request->email,
                'password' => $request->password,
            ]);

            $user->sendEmailVerificationNotification();

            // Force JSON response
            return response()->json([
                'message' => 'Usuário registrado com sucesso. Verifique seu e-mail para ativar a conta.',
                'user' => $user
            ], 201, [], JSON_PRETTY_PRINT);

        } catch (\Exception $e) {
            Log::error('Erro ao registrar usuário: ' . $e->getMessage());
            return response()->json(['message' => 'Erro interno ao registrar usuário' . $e->getMessage()], 500, [], JSON_PRETTY_PRINT);
        }
    }

    public function login(Request $request)
    {
        // Force JSON request
        $request->headers->set('Accept', 'application/json');

        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Auth::attempt(['email' => $request->email, 'password' => $request->password])) {
            return response()->json(['message' => 'Credenciais inválidas'], 401, [], JSON_PRETTY_PRINT);
        }

        if (!$user->hasVerifiedEmail()) {
            return response()->json(['message' => 'E-mail não verificado. Verifique seu e-mail.'], 403, [], JSON_PRETTY_PRINT);
        }

        $token = $user->createToken('token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token
        ], 200, [], JSON_PRETTY_PRINT);
    }


    public function forgotPassword(Request $request)
    {
        try {
            $request->validate([
                'email' => 'required|email|exists:users,email',
            ]);

            $user = User::where('email', $request->email)->first();
            $token = Password::createToken($user);
            $user->notify(new ResetPasswordNotification($token));

            return response()->json([
                'message' => 'Link de redefinição de senha enviado para o seu e-mail.'
            ], 200, [], JSON_PRETTY_PRINT);
        } catch (\Exception $e) {
            Log::error('Erro ao processar pedido de redefinição de senha: ' . $e->getMessage());
            return response()->json([
                'message' => 'Erro interno ao processar pedido de redefinição de senha'
            ], 500, [], JSON_PRETTY_PRINT);
        }
    }

    public function resetPassword(Request $request)
    {
        $request->validate([
            'email' => 'required|email|exists:users,email',
            'token' => 'required|string',
            'password' => 'required|string|min:6|confirmed', // precisa de password_confirmation
        ]);

        $status = Password::reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function ($user, $password) {
                $user->forceFill([
                    'password' => Hash::make($password)
                ])->save();
            }
        );

        if ($status === Password::PASSWORD_RESET) {
            return response()->json(['message' => 'Senha redefinida com sucesso.'], 200);
        }

        return response()->json(['message' => 'Token inválido ou expirado.'], 400);
    }

}