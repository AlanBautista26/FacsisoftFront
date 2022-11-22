@extends('layouts.app_admin', ['activePage' => 'dashboard', 'title' => 'Dashboard'])

@section('content')
    <section class="section">
        <div class="section-body">

        </div>
    </section>
@endsection
@push('scripts-custom')
    <!-- JS Personalizado -->
    <script src="{{ asset('js/admin/dashboard/home.js') }}"></script>
@endpush
