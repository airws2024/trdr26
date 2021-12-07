<template>
    <div>
        <!-- BEGIN breadcrumb -->
        <ol class="breadcrumb float-xl-end">
            <li class="breadcrumb-item">
                <nuxt-link to="/">{{$t('TITLE_MAIN')}}</nuxt-link>
            </li>
            <li class="breadcrumb-item">
                <nuxt-link to="/faq/">{{$t('FAQ')}}</nuxt-link>
            </li>
            <li class="breadcrumb-item active">{{$t('FAQ_FORM_TITLE')}}</li>
        </ol>
        <!-- END breadcrumb -->
        <div class="h1 page-header">{{$t('FAQ_FORM_TITLE')}}</div>
        <client-only>
            <div class="mb-50px row">
                <div class="col-12 col-xl-7">
                    <panel :no-header="true" :no-button="true" :reload="reloaded">
                        <div class="text-gray-700 fs-13px mb-3">{{$t('FAQ_FORM_DESCRIPTION')}}</div>
                        <ValidationObserver class="" tag="form" @submit.prevent="submit()" ref="observer" v-slot="{ invalid }"
                                            method="GET">

                            <ValidationProvider ref="email" tag="div" class="mb-3" rules="required" v-slot="{ errors }">
                                <label for="question" class="form-label fs-13px">{{$t('FAQ_FORM_FIELD_QUESTION')}}</label>
                                <textarea
                                        rows="6"
                                        @input="checkValidate('question')"
                                        @change="checkValidate('question')"
                                        v-model="form.question"
                                        class="form-control fs-13px"
                                        :class="errors.length ? 'has-error' : ''"
                                        placeholder=""
                                        id="question"/>
                            </ValidationProvider>
                            <div class="text-danger mb-3" v-if="Object.keys(error).length">
                                <b-alert variant="danger" v-for="(item, index) in error"
                                         class="mb-1"
                                         dismissible
                                         @dismissed="clearError(index)"
                                         :key="index + '_error'" show>{{item.name}} - {{item.text}}
                                </b-alert>
                            </div>
                            <div class="mb-3" v-if="files">
                                <div class="row align-items-center mb-2" v-for="(file, index) in files" :key="file.id">
                                    <div class="w-50px">
                                        <b-img class="h-50px" :src="require('~/assets/img/filetypes/' + getFileImage(file.name) + '.svg')"/>
                                    </div>
                                    <div class="col flex-1">
                                        {{file.name}}
                                        <span v-if="file.error" class="text-danger mt-2"><br/>{{file.error}}</span>
                                    </div>
                                    <div class="col-sm-4 mt-2 mt-sm-0 d-flex">
                                        <span v-if="file.width" class="text-muted me-4"><b class="text-black">{{$t('FAQ_FORM_FILES_WIDTH')}}:</b><br/> {{file.width || 0}}</span>
                                        <span v-if="file.height" class="text-muted me-4"><b class="text-black">{{$t('FAQ_FORM_FILES_HEIGHT')}}:</b><br/> {{file.height || 0}}</span>
                                        <span class="text-muted"><b
                                                class="text-black">{{$t('FAQ_FORM_FILES_SIZE')}}:</b><br/> {{formatSize(file.size)}}</span>
                                    </div>
                                    <div class="col-sm-2 mt-2 mt-sm-0">
                                        <a class="text-danger d-flex align-items-center text-decoration-none" href="#"
                                           @click.prevent="$refs.upload.remove(file)">
                                            <span class="btn btn-danger btn-icon btn-circle me-2"><i class="fa fa-times"></i></span>{{$t('FAQ_FORM_FILES_REMOVE')}}</a>
                                    </div>
                                </div>
                            </div>
                            <div class="d-flex flex-wrap justify-content-between align-items-center">
                                <file-upload
                                        :disabled="files.length >= maximum"
                                        :class="'btn btn-primary w-100-mobile' + (files.length >= maximum ? ' disabled' : '')"
                                        :post-action="postAction"
                                        :put-action="putAction"
                                        :extensions="extensions"
                                        :accept="accept"
                                        :multiple="multiple"
                                        :directory="directory"
                                        :create-directory="createDirectory"
                                        :size="size || 0"
                                        :maximum="maximum"
                                        :thread="thread < 1 ? 1 : (thread > 5 ? 5 : thread)"
                                        :drop="drop"
                                        :drop-directory="dropDirectory"
                                        :add-index="addIndex"
                                        v-model="files"
                                        @input-filter="inputFilter"
                                        @input-file="inputFile"
                                        ref="upload">
                                    {{$t('FAQ_FORM_FILES_ATTACH')}}
                                </file-upload>
                                <span class="text-muted mt-2 mt-sm-0 mb-3 mb-sm-0 ms-sm-3 me-sm-auto">{{$t('FAQ_FORM_FILES_EXEPT')}}</span>
                                <button type="submit" class="btn btn-success w-200px w-100-mobile">{{$t('FAQ_FORM_SUBMIT')}}</button>
                            </div>
                        </ValidationObserver>
                    </panel>
                </div>
            </div>
            <notifications group="foo"/>
        </client-only>
    </div>
</template>

<script>
    import {mapGetters} from 'vuex';
    import 'flag-icon-css/css/flag-icon.min.css'
    import error from '~/mixins/error.js';

    export default {
        mixins: [error],
        data() {
            return {
                reloaded: false,
                err: {
                    question: false,
                },
                form: {
                    question: '',
                },

                error: {},
                files: [],
                accept: 'image/png,image/gif,image/jpeg,image/jpg,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/vnd.ms-excel,application/vnd.ms-powerpoint,text/plain',
                extensions: 'jpg, gif, png, doc, docx, xls, xlsx, ppt, pptx',
                // extensions: ['gif', 'jpg', 'jpeg','png', 'webp'],
                // extensions: /\.(gif|jpe?g|png|webp)$/i,
                minSize: 1,
                size: 1024 * 1024 * 2,
                multiple: true,
                directory: false,
                drop: false,
                dropDirectory: false,
                createDirectory: false,
                addIndex: false,
                thread: 3,
                maximum: 5,
                name: 'file',
                postAction: '',
                putAction: '',
                isOption: false,
                addData: {
                    show: false,
                    name: '',
                    type: '',
                    content: '',
                },
            }
        },
        mounted() {
        },
        destroyed() {
        },
        computed: {},
        methods: {
            inputFilter(newFile, oldFile, prevent) {
                if (newFile && !oldFile) {
                    // Before adding a file
                    // Filter system files or hide files
                    if (/(\/|^)(Thumbs\.db|desktop\.ini|\..+)$/.test(newFile.name)) {
                        return prevent()
                    }
                    // Filter php html js file
                    if (/\.(php5?|html?|jsx?)$/i.test(newFile.name)) {
                        return prevent()
                    }
                }
                if (newFile && newFile.error === "" && newFile.file && (!oldFile || newFile.file !== oldFile.file)) {
                    // Create a blob field
                    newFile.blob = ''
                    let URL = (window.URL || window.webkitURL)
                    if (URL) {
                        newFile.blob = URL.createObjectURL(newFile.file)
                    }
                    // Thumbnails
                    newFile.thumb = ''
                    if (newFile.blob && newFile.type.substr(0, 6) === 'image/') {
                        newFile.thumb = newFile.blob
                    }
                }
                // image size
                if (newFile && newFile.error === '' && newFile.type.substr(0, 6) === "image/" && newFile.blob && (!oldFile || newFile.blob !== oldFile.blob)) {
                    //newFile.error = 'image parsing'
                    let img = new Image();
                    img.onload = () => {
                        this.$refs.upload.update(newFile, {error: '', height: img.height, width: img.width})
                    }
                    img.onerror = (e) => {
                        this.$refs.upload.update(newFile, {error: this.$t('FAQ_FORM_FILES_ERROR_IMG')})
                        this.error[newFile.id] = {
                            name: newFile.name,
                            text: this.$t('FAQ_FORM_FILES_ERROR_IMG')
                        };
                        this.$refs.upload.remove(newFile)
                    }
                    img.src = newFile.blob
                }
                //file size
                if (newFile && newFile.error === '' && newFile.size > this.size) {
                    this.$refs.upload.update(newFile, {error: this.$t('FAQ_FORM_FILES_ERROR_SIZE')})
                    this.error[newFile.id] = {
                        name: newFile.name,
                        text: this.$t('FAQ_FORM_FILES_ERROR_SIZE')
                    };
                    this.$refs.upload.remove(newFile)
                }
            },
            // add, update, remove File Event
            inputFile(newFile, oldFile) {
                if (newFile && oldFile) {
                    // update
                    if (newFile.progress !== oldFile.progress) {
                        // progress
                    }
                    if (newFile.error && !oldFile.error) {
                        // error
                    }
                    if (newFile.success && !oldFile.success) {
                        // success
                    }
                }
            },

            formatSize(size) {
                if (size > 1024 * 1024 * 1024 * 1024) {
                    return (size / 1024 / 1024 / 1024 / 1024).toFixed(2) + ' TB'
                } else if (size > 1024 * 1024 * 1024) {
                    return (size / 1024 / 1024 / 1024).toFixed(2) + ' GB'
                } else if (size > 1024 * 1024) {
                    return (size / 1024 / 1024).toFixed(2) + ' MB'
                } else if (size > 1024) {
                    return (size / 1024).toFixed(2) + ' KB'
                }
                return size.toString() + ' B'
            },

            getFileImage(filename) {
                let ext = filename.substring(filename.lastIndexOf('.') + 1, filename.length);
                switch (ext) {
                    case 'doc':
                    case 'docx':
                        return 'word';
                    case 'xls':
                    case 'xlsx':
                        return 'excel';
                    case 'ptt':
                    case 'pttx':
                        return 'powerpoint';
                    case 'txt':
                        return 'text';
                    case 'jpg':
                    case 'jpeg':
                    case 'gif':
                    case 'png':
                        return 'jpg';
                }
            },

            clearError(index) {
                this.error = Object.keys(this.error).filter(key => {
                    return key !== index ? this.error[key] : false
                }).reduce((res, key) => (res[key] = this.error[key], res), {});
            },

            checkValidate: function (name) {
                const provider = this.$refs[name];
                if (provider && provider.validate) {
                    provider.validate().then(field => {
                        if (this.err[name]) {
                            this.err[name] = field.valid;
                        }
                    })
                }
            },

            objectToFormData(obj, form, namespace) {
                var fd = form || new FormData();
                var formKey;

                for (var property in obj) {
                    if (obj.hasOwnProperty(property)) {

                        if (namespace) {
                            formKey = namespace + '[' + property + ']';
                        } else {
                            formKey = property;
                        }

                        if (typeof obj[property] === 'object' && !(obj[property] instanceof File)) {

                            this.objectToFormData(obj[property], fd, property);

                        } else {
                            fd.append(formKey, obj[property]);
                        }

                    }
                }

                return fd;
            },

            async submit() {
                const isValid = await this.$refs.observer.validate();
                console.log(this.files)
                if (isValid) {
                    let files = [];
                    for (let i = 0, l = this.files.length; i < l; i++) {
                        files.push(this.files[i].file);
                    }
                    let data = {
                        "id": 1,
                        "jsonrpc": "2.0",
                        "method": "faq.form.add",
                        "params": {
                            ...JSON.parse(JSON.stringify(this.form)),
                            "token": this.$auth.strategy.token.get()
                        },
                        "files": files
                    }
                    this.reloaded = true;
                    this.request(this.objectToFormData(data))
                        .then(res => {
                            this.reloaded = false;
                            if (res.result) {
                                this.form.comment = '';
                                this.$refs.upload.clear();
                                this.errors.clear();
                                this.$swal({
                                    title: this.$t('FAQ_FORM_SUCCESS'),
                                    type: 'success',
                                    icon: 'success',
                                    showCancelButton: false,
                                    buttonsStyling: false,
                                    confirmButtonText: 'OK',
                                    confirmButtonClass: 'btn btn-success',
                                }).then(() => {
                                })
                            } else if (res.error) {
                                this.checkErr(res.error);
                            }
                        });
                }
            },
            async request(params) {
                try {
                    return await this.$axios.$post('/api/v1/api.php', params);
                } catch (err) {
                    throw new Error(this.$t('ERR_SERVER'))
                }
            },
        },
    }
</script>
