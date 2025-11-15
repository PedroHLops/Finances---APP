<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\MailMessage;

class ResetPasswordNotification extends Notification
{
    use Queueable;

    public $token;

    public function __construct($token)
    {
        $this->token = $token;
    }

    public function via($notifiable)
    {
        return ['mail'];
    }

    public function toMail($notifiable)
    {
        $frontendUrl = config('app.frontend_url'); // exemplo: https://meusite.com
        $url = $frontendUrl . '/reset-password?token=' . $this->token . '&email=' . $notifiable->email;

        return (new MailMessage)
            ->subject('Redefinição de senha')
            ->line('Você está recebendo este e-mail porque solicitou redefinição de senha.')
            ->action('Redefinir senha', $url)
            ->line('Se você não solicitou a redefinição, ignore este e-mail.');
    }
}
