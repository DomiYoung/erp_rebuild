<!--
 * @Descripttion: 广告项目
 * @Author: etong
 * @Date: 2022-04-13 13:54:33
 * @LastEditors: WangQi
 * @LastEditTime: 2022-10-31 00:22:48
-->
<template>
  <div class="supplier">
    <div class="flex_between_center">
      <el-select
        v-model.trim="adProjectId"
        :disabled="disabled"
        :remote-method="getProjectList"
        class="flex_grow"
        clearable
        filterable
        remote
        reserve-keyword
        placeholder="请选择广告项目"
        @change="handleChangeAdProjectId($event)"
      >
        <el-option v-for="item in projectList" :key="item.id" :label="item.project_name" :value="item.id"/>
      </el-select>
      <el-button :disabled="disabled" icon="el-icon-more" style="padding: 7px 5px;" @click="handleSupplierOpen"/>
    </div>
    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="选择广告项目" width="80%">
      <CommonList ref="commonList" :module-prop="module" :doc-model-prop="docModel" @listRowClick="listRowClick" />
    </el-dialog>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import Apis from '@/api/commonPage/commonList.js'
export default {
  name: 'AdProject',
  components: { CommonList },
  props: {
    adProjectIdProp: {
      type: [String, Number],
      default: ''
    },
    disabled: {
      type: Boolean,
      default: false // 是否禁用
    },
    adProjectNameProp: {
      type: String,
      default: ''
    },
    adProjectDataProp: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      projectList: [], // 广告项目options
      dialogVisible: false,
      adProjectId: this.adProjectIdProp,
      adProjectName: this.adProjectNameProp,
      adProjectData: this.adProjectDataProp,
      module: 'hr',
      docModel: 'AdProjectModuleCopy',
      queryName: 'GetAdProjectListCopy'
    }
  },
  watch: {
    adProjectId: {
      handler(newVal, oldVal) {
        this.$nextTick(() => {
          this.$emit('update:adProjectIdProp', newVal)
        })
      }
    },
    adProjectName: {
      handler(newVal, oldVal) {
        this.$nextTick(() => {
          this.$emit('update:adProjectNameProp', newVal)
        })
      }
    },
    adProjectIdProp: {
      handler(newVal, oldVal) {
        this.adProjectId = newVal
      },
      immediate: true
    },
    adProjectNameProp: {
      handler(newVal, oldVal) {
        this.adProjectName = newVal
        this.projectList = []
        this.getProjectList(newVal)
      },
      immediate: true
    },
    adProjectData: {
      handler(newVal, oldVal) {
        this.$nextTick(() => {
          this.$emit('update:adProjectDataProp', newVal)
        })
      }
    }
  },
  mounted() {
  },
  methods: {
    // 打开广告项目列表的弹框
    handleSupplierOpen() {
      this.dialogVisible = true
      this.$refs.commonList && this.$refs.commonList.handleFilter()
    },
    // 广告项目列表
    getProjectList(query) {
      if (query !== '') {
        const Query = {
          project_name: query
        }
        const listQueryData = {
          DocModel: this.docModel,
          queryName: this.queryName,
          page_no: 1,
          page_size: 50,
          Query
        }
        const params = {
          module: this.module,
          params: { ...listQueryData }
        }
        Apis.GetDocumentPageList({
          ...params
        }).then(response => {
          if (+response.data.res_status_code === 0) {
            const data_list = response.data.res_content.data_list
            const projectList = []
            data_list && data_list.forEach(element => {
              projectList.push(element)
            })
            this.$set(this, 'projectList', projectList)
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        this.projectList = []
      }
    },
    listRowClick(data) {
      this.dialogVisible = false
      this.adProjectId = data.row.id
      this.adProjectName = data.row.name
      this.adProjectData = data.row
      this.projectList = []
      this.projectList.push(data.row)
      this.handleChangeAdProjectId(this.adProjectId)
    },
    handleChangeAdProjectId(val) {
      const adProjectData = this.projectList.filter(item => { return item.id === val })[0]
      this.$set(this, 'adProjectData', adProjectData)
    }
  }
}
</script>

