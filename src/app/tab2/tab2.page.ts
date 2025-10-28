import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AlertController } from '@ionic/angular';
import { ClientesService } from '../services/clientes.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page {
  form: any;
  clientes: any[] = [];

  constructor(
    private fb: FormBuilder,
    private clientesService: ClientesService,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.crearFormulario();
    this.cargarClientes();
  }

  crearFormulario() {
    this.form = this.fb.group({
      documento_identidad: ['', Validators.required],
      nombre_completo: ['', Validators.required],
      direccion: ['', Validators.required],
      telefono: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  guardarCliente() {
    console.log('Guardando cliente...');
    this.clientesService.guardarCliente(this.form.value).subscribe(
      async (res) => {
        console.log(res);
        await this.mostrarAlerta('Éxito', 'Cliente guardado correctamente');
        this.form.reset();
        this.cargarClientes();
      },
      async (err) => {
        console.error(err);
        await this.mostrarAlerta('Error', 'No se pudo guardar el cliente');
      }
    );
  }

  cargarClientes() {
    this.clientesService.obtenerClientes().subscribe(
      (res) => (this.clientes = res),
      (err) => console.error(err)
    );
  }

  async mostrarAlerta(titulo: string, mensaje: string) {
    const alert = await this.alertController.create({
      header: titulo,
      message: mensaje,
      buttons: ['OK'],
    });
    await alert.present();
  }
}
