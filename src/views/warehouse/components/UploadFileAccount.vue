<template>
  <div class="upload-file">
    <div v-if="isAllow" class="uploadbox">
      <div class="upload" @click="open()">
        <i class="el-icon-upload"/>
        <p>点击上传</p>
      </div>
    </div>
    <draggable v-if="file_list.length>0" :list="file_list" :options="{disabled:disabled,animation:120}" class="file_list" @update="checkMove">
      <div v-for="(item,index) in file_list" :key="index" :style="{'cursor':!disabled? 'move':''}" class="uploadbox">
        <div class="upload">
          <img :src="BASE_CDN_API+item" :onerror="errorImg" alt="点击查看" >
          <!-- <img :src="item" :onerror="errorImg" alt="点击查看" /> -->
          <div class="layer">
            <!-- <a target="view_window" :href="item"> -->
            <a :href="BASE_CDN_API+item" target="view_window">
              <i class="el-icon-zoom-in"/>
            </a>
            <i v-if="isAllow" class="el-icon-delete" @click="deleteimg(index)"/>
          </div>
        </div>
        <el-tooltip v-if="filenames" :content="file_names[index]" class="item" effect="dark" placement="bottom">
          <span class="filename">{{ file_names[index] }}</span>
        </el-tooltip>

      </div>
    </draggable>

    <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" title="上传">
      <dropzone v-if="dialogFormVisible" :id="id" :thumbnail-height="100" :accepted-files="acceptedFiles" :thumbnail-width="100" :max-files="8" default-msg="上传文件" @dropzone-removedFile="dropzoneR" @dropzone-success="dropzoneS" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false;image=[]">取消</el-button>
        <el-button type="primary" @click="confirm()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import draggable from 'vuedraggable'
import Dropzone from '@/components/Dropzone'
import errorimage from '@/assets/word/word.png'
export default {
  name: 'Uploadfile',
  components: { Dropzone, draggable },
  props: {
    id: {
      type: String, // id
      default: 'myVueDropzone'
    },
    files: {
      type: String, // 文件列表
      default: ''
    },
    filenames: {
      type: String, // 文件列表
      default: ''
    },
    maxFiles: {
      type: Number, // 最大上传数
      required: true
    },
    acceptedFiles: {
      type: String, // 可接受文件类型
      default: '.jpg,.gif,.png,.pdf,.xls,.doc'
    },
    disabled: {
      type: Boolean, // 是否可以拖拽排序 true 不开启  false 开启
      default: false
    },
    isAllow: {
      type: Boolean, // 是否允许上传
      default: true
    }
  },
  data() {
    return {
      dialogFormVisible: false,
      errorImg: 'this.src="' + errorimage + '"',
      image: [],
      name: [],
      file_list: [],
      file_names: [],
      BASE_CDN_API:process.env.BASE_CDN_API,
    }
  },
  computed: {},
  watch: {
    files(val, oldVal) {
      // 普通的watch监听
      this.$nextTick(() => {
        if (this.files == '' || !this.files) {
          this.file_list = []
          this.file_names = []
        } else {
          this.file_list = this.files.split(',')
          this.file_names = this.filenames.split(',')
        }
      })
    }
  },
  created() {
    this.$nextTick(() => {
      if (this.files == '' || !this.files) {
        this.file_list = []
        this.file_names = []
      } else {
        this.file_list = this.files.split(',')
        this.file_names = this.filenames.split(',')
      }
    })
  },
  mounted: function() {
    this.$nextTick(() => {
      if (this.files == '' || !this.files) {
        this.file_list = []
        this.file_names = []
      } else {
        this.file_list = this.files.split(',')
        this.file_names = this.filenames.split(',')
      }
    })
  },
  methods: {
    // 上传文件
    dropzoneS(file) {
      this.image.push(JSON.parse(file.xhr.response).File)
      this.name.push(file.name)
    },
    dropzoneR(file) {},
    deleteimg(i) {
      this.file_list.splice(i, 1)
      this.file_names.splice(i, 1)
      this.$emit('changeFile', this.file_list.join(','))
      this.$emit('changeFileName', this.file_names.join(','))
    },
    confirm() {
      if (this.maxFiles == 1) {
        this.file_list = []
        this.file_names = []
      }
      if (this.file_list.length + this.image.length > this.maxFiles) {
        this.$message({
          type: 'warning',
          message: '超过上传数最大值'
        })
        this.dialogFormVisible = false
        this.image = []
        this.name = []
        return false
      }
      this.file_list = this.file_list.concat(this.image)
      this.file_names = this.file_names.concat(this.name)
      this.$emit('changeFile', this.file_list.join(','))
      this.$emit('changeFileName', this.file_names.join(','))
      this.dialogFormVisible = false
      // 开始解析图片
      this.$emit('CheckPhoto', this.file_list.join(','));
      this.image = ''
      this.image = []
      this.name = []
    },
    open() {
      if (
        this.file_list.length + this.image.length >= this.maxFiles &&
        this.maxFiles !== 1
      ) {
        this.$message({
          type: 'warning',
          message: '超过上传数最大值'
        })
        return false
      }
      this.dialogFormVisible = true
    },
    checkMove(e) {
      this.$emit('changeFile', this.file_list.join(','))
      this.$emit('changeFileName', this.file_names.join(','))
    }
  }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.upload-file {
  display: flex;
  align-items: flex-start;
}
.file_list {
  display: flex;
  flex-wrap: wrap;
}
.uploadbox {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 120px;
  margin: 0 10px 0 0;
  color: #42b983;
  .filename {
    width: 120px;
    text-align: center;
    overflow: hidden;
    line-height: 16px;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
}
.upload {
  width: 120px;
  height: 120px;
  border: 1px dashed;
  display: flex;
  justify-content: center;
  align-self: center;
  flex-direction: column;
  color: #42b983;
  overflow: hidden;
  cursor: pointer;
  position: relative;
  margin: 6px 6px 6px 0;
  border-radius: 5px;
  padding: 0;
  float: left;
  cursor: pointer;
  i {
    font-size: 1.5em;
    text-align: center;
  }
  p {
    text-align: center;
    font-size: 0.5em;
  }
  img {
    position: absolute;
    left: 0px;
    right: 0px;
    top: 0px;
    bottom: 0px;
    margin: auto;
    width: 110px;
    display: block;
  }
  .layer {
    position: absolute;
    left: 0px;
    right: 0px;
    top: 0px;
    bottom: 0px;
    margin: auto;
    transition-property: background 0.3s ease-out 0s;
    /* Firefox 4 */
    -moz-transition: background 0.3s ease-out 0s;
    /* Safari and Chrome */
    -webkit-transition: background 0.3s ease-out 0s;
    /* Opera */
    -o-transition: background 0.3s ease-out 0s;
    i {
      display: none;
    }
  }
  .layer:hover {
    background: rgba($color: #000000, $alpha: 0.4);
    color: white;
    display: flex;
    justify-content: space-around;
    align-items: center;
    i {
      display: block;
    }
  }
}
</style>
