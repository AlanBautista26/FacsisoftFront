<?php

namespace App\Http\Controllers\Admin\Aplication;

use App\Http\Controllers\Controller;
use App\Models\Client;
use Illuminate\Http\Request;

class ClientController extends Controller
{

    public function index(Request $request)
    {
        /* if ($request->ajax()) {
            $clients = Client::join('personas', 'empresas.id_persona', '=', 'personas.id_persona')
                ->select('empresas.id_persona', 'personas.ruc', 'personas.nombres', 'empresas.direccion', 'empresas.sub_dominio', 'empresas.fec_afiliacion', 'empresas.fec_suspencion', 'empresas.fec_cancelacion', 'empresas.status')
                ->orderBy('personas.ruc')->get();;
            return datatables()->of($clients)->toJson();
        } */
        return view('admin.pages.aplication.client.index');
    }

    public function create()
    {
        //
    }

    public function store(Request $request)
    {
        //
    }

    public function show(Client $client)
    {
        //
    }

    public function edit(Client $client)
    {
        //
    }

    public function update(Request $request, Client $client)
    {
        //
    }

    public function destroy(Client $client)
    {
        //
    }
}
