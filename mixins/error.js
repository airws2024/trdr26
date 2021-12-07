export default {
    methods: {
        checkErr(error) {
            if (error) {
                if (error.code && error.code === 31001) {
                    this.$auth.logout();
                    this.$router.push('/auth/');
                }
                if (!!this.$swal) {
                    this.$swal({
                        title: this.$t('MESSAGES_TITLE_ERROR'),
                        text: error.code ? this.$t('ERR_' + error.code) : error,
                        type: 'error',
                        icon: 'error',
                        showCancelButton: false,
                        buttonsStyling: false,
                        confirmButtonText: 'OK',
                        confirmButtonClass: 'btn btn-danger',
                    }).then((result) => {
                    })
                }
            }
        }
    }
}
