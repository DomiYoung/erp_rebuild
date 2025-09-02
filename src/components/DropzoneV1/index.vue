<template>
  <div :ref="id" :action="url + '?className1='+className1 +'&className2='+className2" :id="id" class="dropzone">
    <input type="file" name="file"/>
  </div>
</template>

<script>
import Dropzone from 'dropzone'
import 'dropzone/dist/dropzone.css'
import { getToken } from '@/utils/auth'
import jwt from 'jsonwebtoken' // 使用 jsonwebtoken 库

Dropzone.autoDiscover = false

export default {
  props: {
    className1: {
      type: String,
      default: ''
    },
    className2: {
      type: String,
      default: ''
    },
    id: {
      type: String,
      required: true
    },
    url: {
      type: String,
      // 获取当前连接的地址
      //  default: 'https://api.shjinjia.com.cn/api/file/FileSYS'
      default: (process.env.ENV_CONFIG === 'dev' || process.env.ENV_CONFIG === 'sit'
        ? JSON.parse(localStorage.getItem('baseApiData'))
          ? JSON.parse(localStorage.getItem('baseApiData')).api_address
          : process.env.BASE_API
        : process.env.BASE_API) + '/file/FileSYS'
    },
    clickable: {
      type: Boolean,
      default: true
    },
    defaultMsg: {
      type: String,
      default: '上传图片'
    },
    acceptedFiles: {
      type: String,
      default: '.jpg,.gif,.png,.pdf,.xls,.doc'
    },
    thumbnailHeight: {
      type: Number,
      default: 200
    },
    thumbnailWidth: {
      type: Number,
      default: 200
    },
    showRemoveLink: {
      type: Boolean,
      default: false
    },
    maxFilesize: {
      type: Number,
      default: 100
    },
    maxFiles: {
      type: Number,
      default: 3
    },
    autoProcessQueue: {
      type: Boolean,
      default: true
    },
    useCustomDropzoneOptions: {
      type: Boolean,
      default: false
    },
    defaultImg: {
      default: '',
      type: [String, Array]
    },
    couldPaste: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      dropzone: '',
      initOnce: true,
      loading: 0,
      tokenValue: ''
    }
  },
  watch: {
    defaultImg(val) {
      if (val.length === 0) {
        this.initOnce = false
        return
      }
      if (!this.initOnce) return
      this.initImages(val)
      this.initOnce = false
    }
  },
  mounted() {
    const isDev = process.env.NODE_ENV === 'development'
    this.tokenValue = (isDev && getToken()) || localStorage.getItem('access_token')
    const element = document.getElementById(this.id)
    const vm = this
    const headers = {}
    if (this.isValidJwt(this.tokenValue)) {
      headers['Authorization'] = `Bearer ${this.tokenValue}`
    } else {
      headers['token'] = this.tokenValue
    }
    this.dropzone = new Dropzone(element, {
      headers,
      clickable: this.clickable,
      thumbnailWidth: this.thumbnailWidth,
      thumbnailHeight: this.thumbnailHeight,
      maxFiles: this.maxFiles,
      maxFilesize: this.maxFilesize,
      dictRemoveFile: 'Remove',
      addRemoveLinks: this.showRemoveLink,
      acceptedFiles: this.acceptedFiles,
      autoProcessQueue: this.autoProcessQueue,
      timeout: 120000,
      dictDefaultMessage:
        '<i style="margin-top: 3em;display: inline-block" class="material-icons">' +
        this.defaultMsg +
        '</i><br>Drop files here to upload',
      dictMaxFilesExceeded: '只能一个',
      previewTemplate:
        '<div class="dz-preview dz-file-preview">  <div class="dz-image" style="width:' +
        this.thumbnailWidth +
        'px;height:' +
        this.thumbnailHeight +
        'px" ><img style="width:' +
        this.thumbnailWidth +
        'px;height:' +
        this.thumbnailHeight +
        'px" data-dz-thumbnail /></div>  <div class="dz-details" style="opacity:1"><div class="dz-size"><span data-dz-size></span></div> <div class="dz-progress"><span class="dz-upload" style="width:0%;" data-dz-uploadprogress></span></div>  <div class="dz-error-message"><span data-dz-errormessage></span></div>  <div class="dz-success-mark"> <i class="material-icons">done</i> </div>  <div class="dz-error-mark"><i class="material-icons">error</i></div></div>',
      init() {
        const val = vm.defaultImg
        if (!val) return
        if (Array.isArray(val)) {
          if (val.length === 0) return
          val.map((v, i) => {
            const mockFile = { name: 'name' + i, size: 12345, url: v }
            this.options.addedfile.call(this, mockFile)
            this.options.thumbnail.call(this, mockFile, v)
            mockFile.previewElement.classList.add('dz-success')
            mockFile.previewElement.classList.add('dz-complete')
            vm.initOnce = false
            return true
          })
        } else {
          const mockFile = { name: 'name', size: 12345, url: val }
          this.options.addedfile.call(this, mockFile)
          this.options.thumbnail.call(this, mockFile, val)
          mockFile.previewElement.classList.add('dz-success')
          mockFile.previewElement.classList.add('dz-complete')
          vm.initOnce = false
        }
      },
      accept: (file, done) => {
        done()
      },
      sending: (file, xhr, formData) => {
        if (document.querySelector('.dz-upload').style) {
          var T = setInterval(() => {
            if (document.querySelector('.dz-upload')) {
              document.querySelector('.dz-upload').style.width =
                this.loading + '%'
            } else {
              clearTimeout(T)
            }
            if (this.loading < 80) {
              this.loading = this.loading + 10
            }
            if (this.loading == 100) {
              clearTimeout(T)
            }
          }, 1000)
        }
        vm.initOnce = false
      },
      uploadprogress: (file, progress, bytesSent) => {
        // document.querySelector(".dz-upload").setAttribute("width", "50%");
        this.loading = 100
        document.querySelector('.dz-upload').style.width = this.loading + '%'
      }
    })

    if (this.couldPaste) {
      document.addEventListener('paste', this.pasteImg)
    }

    this.dropzone.on('success', file => {
      vm.$emit('dropzone-success', file, vm.dropzone.element)
    })
    this.dropzone.on('addedfile', file => {
      vm.$emit('dropzone-fileAdded', file)
    })
    this.dropzone.on('removedfile', file => {
      vm.$emit('dropzone-removedFile', file)
    })
    this.dropzone.on('error', (file, error, xhr) => {
      vm.$emit('dropzone-error', file, error, xhr)
    })
    this.dropzone.on('successmultiple', (file, error, xhr) => {
      vm.$emit('dropzone-successmultiple', file, error, xhr)
    })
    // 获取当前连接的地址
  },

  destroyed() {
    document.removeEventListener('paste', this.pasteImg)
    this.dropzone.destroy()
  },
  methods: {
    isValidJwt(token, secret) {
      try {
        const decoded = jwt.decode(token, { complete: true })
        return !!decoded && Object.keys(decoded).includes('header') && Object.keys(decoded).includes('payload')
      } catch (e) {
        console.log(e)
        return false
      }
    },
    removeAllFiles() {
      this.dropzone.removeAllFiles(true)
    },
    processQueue() {
      this.dropzone.processQueue()
    },
    pasteImg(event) {
      const items = (event.clipboardData || event.originalEvent.clipboardData)
        .items
      if (items[0].kind === 'file') {
        this.dropzone.addFile(items[0].getAsFile())
      }
    },
    initImages(val) {
      if (!val) return
      if (Array.isArray(val)) {
        val.map((v, i) => {
          const mockFile = { name: 'name' + i, size: 12345, url: v }
          this.dropzone.options.addedfile.call(this.dropzone, mockFile)
          this.dropzone.options.thumbnail.call(this.dropzone, mockFile, v)
          mockFile.previewElement.classList.add('dz-success')
          mockFile.previewElement.classList.add('dz-complete')
          return true
        })
      } else {
        const mockFile = { name: 'name', size: 12345, url: val }
        this.dropzone.options.addedfile.call(this.dropzone, mockFile)
        this.dropzone.options.thumbnail.call(this.dropzone, mockFile, val)
        mockFile.previewElement.classList.add('dz-success')
        mockFile.previewElement.classList.add('dz-complete')
      }
    }
  }
}
</script>

<style scoped>
.dropzone {
  border: 2px solid #e5e5e5;
  font-family: "Roboto", sans-serif;
  color: #777;
  transition: background-color 0.2s linear;
  padding: 5px;
}

.dropzone:hover {
  background-color: #f6f6f6;
}

i {
  color: #ccc;
}

.dropzone .dz-image img {
  width: 100%;
  height: 100%;
}

.dropzone input[name="file"] {
  display: none;
}

.dropzone .dz-preview .dz-image {
  border-radius: 0px;
}

.dropzone .dz-preview:hover .dz-image img {
  transform: none;
  -webkit-filter: none;
  width: 100%;
  height: 100%;
}

.dropzone .dz-preview .dz-details {
  bottom: 0px;
  top: 0px;
  color: white;
  background-color: rgba(33, 150, 243, 0.8);
  /* transition: opacity .2s linear; */
  text-align: left;
  opacity: 1 !important;
}
.dropzone .dz-preview .dz-details .dz-filename span,
.dropzone .dz-preview .dz-details .dz-size span {
  background-color: transparent;
}

.dropzone .dz-preview .dz-details .dz-filename:not(:hover) span {
  border: none;
}

.dropzone .dz-preview .dz-details .dz-filename:hover span {
  background-color: transparent;
  border: none;
}

.dropzone .dz-preview .dz-remove {
  position: absolute;
  z-index: 30;
  color: white;
  margin-left: 15px;
  padding: 10px;
  top: inherit;
  bottom: 15px;
  border: 2px white solid;
  text-decoration: none;
  text-transform: uppercase;
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 1.1px;
  /* opacity: 0; */
}

.dropzone .dz-preview:hover .dz-remove {
  opacity: 1;
}

.dropzone .dz-preview .dz-success-mark,
.dropzone .dz-preview .dz-error-mark {
  margin-left: -40px;
  margin-top: -50px;
}

.dropzone .dz-preview .dz-success-mark i,
.dropzone .dz-preview .dz-error-mark i {
  color: white;
  font-size: 5rem;
}
.dropzone .dz-preview .dz-progress .dz-upload {
  background: linear-gradient(to bottom, #4d939fa1, #4d939f) !important;
}
</style>
