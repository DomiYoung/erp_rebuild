<template>
  <div id="editor" class="editor_gg">
    <div ref="editorElem" :style="{'text-align':'left','position':'relative',height:height+'!important'}"></div>
  </div>
</template>
<script>
import E from 'wangeditor'
export default {
  name: 'Wangeditor',
  model: { // v-model本质上是一个语法糖 这一步在父组件中可使用v-model
    prop: 'editorContent',
    event: 'change'
  },
  props: {
    editorContent: {
      type: String,
      default: ''
    },
    height: {
      type: String,
      default: '550px'
    }
  },
  data() {
    return {
      Content: ''
    }
  },
  watch: {
    editorContent: {
      handler(newValue, oldValue) {
        this.editor.txt.html(newValue)
        this.Content = newValue
      }
    }
  },
  mounted() {
    this.editor = new E(this.$refs.editorElem)
    this.editor.customConfig.uploadImgServer =
      'http://api.malladmin.shjinjia.com.cn/api/Upload/RichTextUpload?fileNextFolder=999'
    this.editor.customConfig.hideLinkImg = true
    this.editor.customConfig.uploadFileName = 'fileNextFolder'
    this.editor.customConfig.onchange = html => {
      this.Content = html
    }
    this.editor.customConfig.uploadImgHooks = {
      customInsert: function(insertImg, result, editor) {
        // 图片上传并返回结果，自定义插入图片的事件（而不是编辑器自动插入图片！！！）
        // insertImg 是插入图片的函数，editor 是编辑器对象，result 是服务器端返回的结果

        // 举例：假如上传图片成功后，服务器端返回的是 {url:'....'} 这种格式，即可这样插入图片：

        var url = result
        insertImg(url)

        // result 必须是一个 JSON 格式字符串！！！否则报错
      }
    }

    this.editor.customConfig.onchange = (html) => {
      this.Content = html // 绑定当前组件的值
      this.$emit('change', this.Content) // 将内容同步到父组件中
    }
    this.editor.create()
    const content = decodeURIComponent(this.Content).replace('+', ' ')
    this.editor.txt.html(content)
  },
  methods: {
    getWords() {
      return this.Content
    }
  }
}
</script>
<style lang="scss" scoped>
.editor_gg {
  /deep/.w-e-text-container {
    height: 88% !important;
  }
}
</style>
