<div class="main-sidebar sidebar-style-2">
    <aside id="sidebar-wrapper">
        <div class="sidebar-brand">
            <a href="#"> 
                <img alt="image" src="{{ asset('metch/media/logos/log.png') }}" class="header-logo" />
                {{-- <span class="logo-name">FacsiSoft</span> --}}
            </a>
        </div>
        <ul class="sidebar-menu">

            <li class="menu-header">Main</li>

            <li class="dropdown {{ $activePage == 'dashboard' ? 'active' : '' }}">
                <a href="{{ route('home') }}" class="nav-link"><i data-feather="monitor"></i><span>Dashboard</span></a>
            </li>

            <li class="dropdown {{ $activePage == 'client' ? 'active' : '' }}">
                <a href="#" class="menu-toggle nav-link has-dropdown"><i
                        data-feather="server"></i><span>Aplicación</span></a>
                <ul class="dropdown-menu">
                    <li class="{{ $activePage == 'client' ? 'active' : '' }}"><a class="nav-link"
                            href="{{ route('clients.index') }}">Clientes</a></li>
                </ul>
            </li>

        </ul>
    </aside>
</div>
