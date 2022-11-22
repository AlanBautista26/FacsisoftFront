<?php

use App\Http\Controllers\Admin\Aplication\ClientController;
use App\Http\Controllers\Admin\Auth\LoginController;
use App\Http\Controllers\Admin\Dashboard\HomeController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

/* Route::get('/', function () {
    return view('welcome');
}); */

// Route::get('/login', function () {
//     return view('admin.pages.auth.login');
// });

Route::get('/', function () {
    return redirect('/login');
});
//Pagina Dashboard
Route::get('/login', [LoginController::class, 'index'])->name('home');

//Pagina Dashboard
Route::get('/home', [HomeController::class, 'index'])->name('home');

///////////////////////////////////// CLIENTES ////////////////////////////////////////////////////////////
//Pagina Gestor de clientes
Route::resource('clients', ClientController::class)->only(['index', 'store', 'edit', 'update', 'destroy']);
