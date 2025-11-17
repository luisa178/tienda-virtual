<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ResetPasswordNotification extends Notification
{
    use Queueable;

    public string $url;


    public function __construct(string $url)
    {
        $this->url = $url;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    /**
     * Get the mail representation of the notification.
     */
        public function toMail(object $notifiable): MailMessage
        {
            return (new MailMessage)
                ->Subject('Recupera tu contraseña')
                ->greeting('Hola!'. $notifiable->nombre ?: 'usuario')
                ->line('Hemos recibido una solicitud para reestablecer la contraseña de tu cuenta.')
                ->action('Reestablecer contraseña', $this->url)
                ->line('Si no has solicitado el cambio de contraseña, puedes ignorar este correo.')
                ->salutation('-Sar.Ga');
        }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            //
        ];
    }
}
