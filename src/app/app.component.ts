import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
// Alfabeto por defecto
  alfabetoDefault: string ='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 ';

  mensaje: string = '';
  alfabeto: string = this.alfabetoDefault;
  metodo: string = 'cesar';
  desplazamiento: number = 3;
  resultado: string = '';

  //En caso que halla apretado cifrar, entra aqui
  procesar(esCifrado: boolean) {

    // Si no hay alfabeto, se pone el ascii completo por default
    if (!this.alfabeto || this.alfabeto.length === 0) {
      this.alfabeto = this.alfabetoDefault;
    }

    //Incluir el espacio para mas discresion
    if (!this.alfabeto.includes(' ')) {
      this.alfabeto += ' ';
    }

    switch (this.metodo) {

      case 'cesar':
        const shift = esCifrado ? this.desplazamiento : -this.desplazamiento; //Aqui determina para desencriptar
        //el metodo cesar. Si coloco descifrar el movimiento sera negativo

        this.resultado = this.aplicarCesar(this.mensaje, shift);
        break;

      case 'atbash':
        // Atbash es simétrico (cifrar = descifrar)
        this.resultado = this.aplicarAtbash(this.mensaje);
        break;
    }
  }

  //CIFRADO CESAR 
  aplicarCesar(texto: string, shift: number): string {

    const alfabeto = this.alfabeto;
    const n = alfabeto.length;

    return texto
      .split('')
      .map(char => {

        const idx = alfabeto.indexOf(char);

        // Si la letra no esta en el alfabeto no la cambia
        if (idx === -1) return char;

        // Fórmula segura de módulo positivo
        const nuevaPos = ((idx + shift) % n + n) % n;

        return alfabeto[nuevaPos];
      })
      .join('');
  }

  // CIFRADO ATBASH
  aplicarAtbash(texto: string): string {

    const alfabeto = this.alfabeto;
    const n = alfabeto.length;

    return texto.split('').map(char => {

        const idx = alfabeto.indexOf(char);

        if (idx === -1) return char;

        return alfabeto[n - 1 - idx];
      })
      .join('');
  }
}

