<template>
  <div class="filter-container">
    <AdvancedSearch ref="advancedSearch" class="filter-item search" @clearQuery="clearQuery">
      <div slot="searchHeader" class="promotion-date">
        <el-select v-model="listQuery.status" clearable filterable placeholder="单据状态" class="wth_120 filter-item">
          <el-option
            v-for="item in baseInfo.celeb_kol_intention_status"
            :key="item.value"
            :label="item.name"
            :value="item.value"
          />
        </el-select>
        <el-input
          v-model="listQuery.nick_name"
          v-trim
          placeholder="红人昵称/红人平台昵称"
          clearable
          class="wth_150 filter-item"
          @keyup.enter.native="searcHandle"
        />
        <el-input
          v-model="listQuery.pick_order"
          v-trim
          placeholder="提号申请单号"
          clearable
          class="wth_150 filter-item"
          @keyup.enter.native="searcHandle"
        />
        <el-input
          v-model="listQuery.project_name"
          v-trim
          placeholder="关联推广方案"
          clearable
          class="wth_150 filter-item"
          @keyup.enter.native="searcHandle"
        />
        <el-input
          v-model="listQuery.provider_name"
          v-trim
          placeholder="供应商"
          clearable
          class="wth_150 filter-item"
          @keyup.enter.native="searcHandle"
        />

        <el-select v-model="listQuery.source_way" clearable filterable placeholder="创建方式" class="wth_120 filter-item">
          <el-option
            v-for="item in baseInfo.PickpoolSourceWay"
            :key="item.value"
            :label="item.name"
            :value="item.value"
          />
        </el-select>
        <el-select
          v-model="listQuery.belonging_stage"
          clearable
          filterable
          class="wth_120 filter-item"
          placeholder="所属阶段"
        >
          <el-option
            v-for="item in baseInfo.PickpoolBelongingStage"
            :key="item.value"
            :label="item.name"
            :value="item.value"
          />
        </el-select>
      </div>
      <div slot="searchButton" style="margin-left: 10px" class="searchButton">
        <div class="button">
          <el-button
            v-waves
            class="filter-item primary-btn"
            type="primary"
            icon="el-icon-search"
            @click="searcHandle"
          />
        </div>
        <div>
          <el-button
            v-waves
            class="filter-item primary-btn hasIcon-btn"
            round
            type="primary"
            icon="el-icon-plus"
            @click="createPromotionHandle"
          >创建红人初选号</el-button>
          <el-button
            v-if="checkPermissionByMeta('batchAdoption', $route.meta.page_functions) === '9'"
            v-waves
            class="filter-item primary-btn hasIcon-btn"
            icon="el-icon-finished"
            round
            type="primary"
            @click="batchAdoption"
          >批量采纳</el-button>
          <el-button
            v-if="checkPermissionByMeta('batchDelete', $route.meta.page_functions) === '9'"
            v-waves
            class="filter-item hasIcon-btn"
            type="default"
            round
            icon="el-icon-circle-close"
            @click="batchDelete"
          >批量删除</el-button>
          <el-button
            v-if="checkPermissionByMeta('exportImport', $route.meta.page_functions) === '9'"
            v-waves
            class="filter-item hasIcon-btn"
            type="default"
            round
            icon="el-icon-upload2"
            @click="handleUpload"
          >导入</el-button>
        </div>
      </div>
      <div slot="searchList" class="filter-container  kol_container">
        <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="120px">
          <el-row>
            <el-col :span="12">
              <el-form-item label="红人初选号">
                <el-input v-model="listQuery.intention_no" v-trim placeholder="请填写" clearable class="filter-item" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="红人平台id">
                <el-input v-model="listQuery.platform_id" v-trim placeholder="请填写" clearable class="filter-item" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="达人量级">
                <el-select v-model="listQuery.level" clearable filterable placeholder="请选择">
                  <el-option
                    v-for="item in baseInfo.platform_level"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="平台">
                <el-select v-model="listQuery.platform_code" clearable filterable placeholder="请选择">
                  <el-option
                    v-for="item in baseInfo.cele_plateform_code"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="合作形式">
                <el-cascader
                  v-model="listQuery.promote_type"
                  :options="promoteTypeTree"
                  :props="defaultProps"
                  class="filter-item w100"
                  placeholder="请选择"
                  clearable
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="合作目的">
                <el-select v-model="listQuery.purpose_type_value" clearable filterable multiple placeholder="请选择">
                  <el-option
                    v-for="item in baseInfo.celeb_work_purpose_type"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="内容形式">
                <el-select v-model="listQuery.cooperation_type_value" clearable filterable placeholder="请选择">
                  <el-option
                    v-for="item in baseInfo.celeb_work_cooperation_type"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>

            <el-col :span="12">
              <el-form-item label="硬广/软广">
                <el-select v-model="listQuery.has_link_type_name" clearable filterable placeholder="请选择">
                  <el-option
                    v-for="item in baseInfo.celeb_work_has_link_type_name_type"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="挂链形式">
                <el-select v-model="listQuery.has_link" clearable filterable placeholder="请选择">
                  <el-option
                    v-for="item in baseInfo.celeb_work_has_link_type"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="是否授权">
                <el-select v-model="listQuery.video_auth_type_value" clearable filterable placeholder="请选择">
                  <el-option
                    v-for="item in baseInfo.celeb_promote_authorize_type"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="服务内容">
                <el-input
                  v-model="listQuery.promote_service_content_name"
                  v-trim
                  placeholder="请填写"
                  clearable
                  class="filter-item"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="是否走平台">
                <el-select v-model="listQuery.platform_type_value" clearable filterable placeholder="请选择">
                  <el-option
                    v-for="item in baseInfo.celeb_work_platform_type"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="推荐时间起">
                <el-date-picker
                  v-model="listQuery.begin_create_time"
                  v-trim
                  type="date"
                  class="filter-item"
                  value-format="yyyy-MM-dd 00:00:00"
                  placeholder="请选择"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="推荐时间止">
                <el-date-picker
                  v-model="listQuery.end_create_time"
                  v-trim
                  type="date"
                  class="filter-item"
                  format="yyyy-MM-dd"
                  value-format="yyyy-MM-dd 23:59:59"
                  placeholder="请选择"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="发布时间起">
                <el-date-picker
                  v-model="listQuery.begin_publish_time"
                  v-trim
                  type="date"
                  class="filter-item"
                  value-format="yyyy-MM-dd 00:00:00"
                  placeholder="请选择"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="发布时间止">
                <el-date-picker
                  v-model="listQuery.end_publish_time"
                  v-trim
                  type="date"
                  class="filter-item"
                  format="yyyy-MM-dd"
                  value-format="yyyy-MM-dd 23:59:59"
                  placeholder="请选择"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="红人到手价起">
                <el-input
                  v-model="listQuery.begin_cooperation_count"
                  v-trim
                  placeholder="请填写"
                  clearable
                  class="filter-item"
                  @input="(value) => (listQuery.begin_cooperation_count = handleInput(value, 2))"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="红人到手价止">
                <el-input
                  v-model="listQuery.end_cooperation_count"
                  v-trim
                  placeholder="请填写"
                  clearable
                  class="filter-item"
                  @input="(value) => (listQuery.end_cooperation_count = handleInput(value, 2))"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
    </AdvancedSearch>
    <!-- 导入模态框 -->
    <UploadTemplate ref="uploadTemplate" :template-code="templateCode" @submitFile="submitFile" />
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import UploadTemplate from '@/components/UploadTemplate'
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { deepClone, handleInput } from '@/utils'
import {
  GetPromoteTypeTree
} from '@/api/kolPurchase/PromotionplanDetail'
import { ReImport } from '@/api/kolPurchase/RedSelectionPool'
export default {
  name: 'Search',
  components: {
    AdvancedSearch,
    UploadTemplate
  },
  directives: {
    waves
  },
  data() {
    return {
      listQuery: {
        status: '10'
      },
      baseInfo: {},
      promoteTypeTree: [],
      templateCode: 'CelebKolPickpool',
      defaultProps: {
        value: 'value',
        label: 'name',
        children: 'children'
      }
    }
  },
  created() {
    this.getInfo()
    this.GetPromoteTypeTreeFn()
    this.searcHandle()
  },
  methods: {
    deepClone,
    checkPermissionByMeta,
    handleInput,

    // 搜索
    searcHandle() {
      const listQuery = deepClone(this.listQuery)
      if (Array.isArray(listQuery.purpose_type_value)) {
        listQuery.purpose_type_value = listQuery.purpose_type_value.join(',')
      }

      // 处理合作形式
      if (Array.isArray(listQuery.promote_type)) {
        listQuery.promote_type =
          listQuery.promote_type[listQuery.promote_type.length - 1]
      }
      this.$emit('search', listQuery)
    },

    // 导入
    handleUpload() {
      this.$refs.uploadTemplate.handleOpen()
    },

    /**
     * @description: 导入确认按钮
     * @param {type}
     * @return {type}
     */
    submitFile(file_path) {
      ReImport({
        file_path
      }).then(res => {
        const { res_content, res_message, res_status_code } = res.data
        if (res_status_code === '0') {
          this.$refs.uploadTemplate.handleClose()
          this.$emit('finsh')
        } else if (res_status_code === '99999') {
          this.$refs.uploadTemplate.submitErrorCb(res_content)
          return []
        } else {
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
          this.$message.error(res_message)
          return []
        }
      })
    },

    // 创建红人初选号
    createPromotionHandle() {
      this.$emit('create')
    },

    // 清空查询条件
    clearQuery() {
      const arr = [
        'status',
        'nick_name',
        'pick_order',
        'project_name',
        'provider_name',
        'source_way'
      ]
      Object.keys(this.listQuery).forEach((key) => {
        if (!arr.includes(key)) {
          this.listQuery[key] = '' // 或者设置为 null
        }
      })
    },

    // 公共接口获取字段
    async getInfo() {
      await GetBaseData({
        codetypes:
          'celeb_kol_intention_status,PickpoolSourceWay,platform_level,cele_plateform_code,celeb_work_cooperation_type,celeb_work_purpose_type,celeb_work_cooperation_type,celeb_work_has_link_type_name_type,celeb_work_has_link_type,celeb_promote_authorize_type,celeb_work_platform_type,PickpoolBelongingStage'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 获取合作形式
     */
    GetPromoteTypeTreeFn() {
      const params = {
        projectId: null
      }
      GetPromoteTypeTree(params).then((res) => {
        if (res.data.res_status_code === '0') {
          this.promoteTypeTree = res.data.res_content
        }
      })
    },

    // 批量删除
    batchDelete() {
      this.$emit('batchDelete')
    },

    // 批量采纳
    batchAdoption() {
      this.$emit('batchAdoption')
    }
  }
}
</script>
<style lang='scss' scoped>
.filter-container {
  .el-col-12 {

    /deep/.el-input__inner,
    .el-select,
    .el-date-editor.el-input {
      width: 100%;
    }
  }
}

/deep/.el-form-item--mini .el-form-item__content {
  line-height: 18px;
}
</style>
