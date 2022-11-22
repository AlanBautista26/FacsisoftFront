<script src="https://cdn.datatables.net/1.13.1/js/jquery.dataTables.min.js"></script>
<script src="https://cdn.datatables.net/1.13.1/js/dataTables.bootstrap4.min.js"></script>
<script src="https://cdn.datatables.net/buttons/2.3.2/js/dataTables.buttons.min.js"></script>
<script src="https://cdn.datatables.net/buttons/2.3.2/js/buttons.bootstrap4.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.1.3/jszip.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.53/pdfmake.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdfmake/0.1.53/vfs_fonts.js"></script>
<script src="https://cdn.datatables.net/buttons/2.3.2/js/buttons.html5.min.js"></script>
<script src="https://cdn.datatables.net/buttons/2.3.2/js/buttons.print.min.js"></script>
<script src="https://cdn.datatables.net/buttons/2.3.2/js/buttons.colVis.min.js"></script>

<script>
    $(document).ready(function() {
        //DATA TABLES ERROR DEBUG
        $.fn.dataTable.ext.errMode = 'none';
        $.fn.dataTable.ext.errMode = (error) => {
            //console.log(error);
            //console.log(error.jqXHR.status);
            if (error.jqXHR.status == 401) {
                alert("Su sesión ha expirado, ingrese nuevamente");
                location.reload();
            } else if (error.jqXHR.status == 419) {
                alert("Su sesión ha expirado, ingrese nuevamente");
                location.reload();
            } else {
                window.notification(
                    "warning",
                    "Advertencia!",
                    "¡Ocurrio un error al cargar datos en la tabla!"
                );
            }
        };
    });
</script>
