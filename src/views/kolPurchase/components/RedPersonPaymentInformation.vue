<!-- 请选择服务内容 -->
<template>
  <div>
    <div v-if="show" class="flex_between_center">
      <el-popover
        :disabled="!nc_id"
        placement="top-start"
        width="230"
        trigger="hover"
      >
        <div v-if="currentSelectItem" class="fS12 color7f">
          <div class="flex">
            <span class="lable">商务联系人：</span>
            <span >{{ currentSelectItem.business_user_name || currentSelectItem.business_contact_user_name }}</span>
          </div>
          <div class="flex">
            <span class="lable">手机号：</span>
            <span>{{ currentSelectItem.tel }}</span>
          </div>
          <div class="flex">
            <span class="lable">收款方式：</span>
            <span>{{ currentSelectItem.receivales_type_name }}</span>
          </div>
          <div class="flex">
            <span class="lable">收款账号：</span>
            <span>{{ currentSelectItem.account }}</span>
          </div>
          <div v-if="currentSelectItem.receivales_type === '10'" class="flex">
            <span class="lable">开户行：</span>
            <span>{{ currentSelectItem.account_bank }}</span>
          </div>
        </div>
        <el-select
          slot="reference"
          v-model.trim="nc_id"
          :remote-method="remoteMethod"
          :loading="listLoading"
          :disabled="disabled"
          class="w100"
          clearable
          filterable
          remote
          reserve-keyword
          placeholder="选择红人收款信息"
          @change="handleChange"
        >
          <el-option
            v-for="item in moldList"
            :key="item.id"
            :label="item.splicingT"
            :value="item.id"
          />
        </el-select>
      </el-popover>

      <el-button
        v-if="!disabled"
        style="padding: 6px 6px"
        class="flex_grow"
        icon="el-icon-more"
        @click="handleOpen"
      />
    </div>
    <el-dialog
      :visible.sync="dialogTableVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="选择红人收款信息"
      top="5vh"
      width="60%"
    >
      <div>
        <span class="calculation_table" @click="goJumpHandle">变更红人收款信息</span>
        <CommonTable
          :list="list"
          :total="total"
          :list-loading="listLoading"
          :height="500"
          :field-conf="fieldConf"
          @refresh="getList"
          @rowClick="handleCurrentChange"
        >
          <template slot-scope="scope" slot="action">
            <el-radio v-model="formdata.selectId" :label="scope.row.id">
              <span class="el-radio__label"></span>
            </el-radio>
          </template>
        </CommonTable>
      </div>
      <div slot="footer" class="dialog-footer">
        <span>
          <el-button @click="dialogTableVisible = false">取 消</el-button>
          <el-button
            :disabled="formdata.selectId ? false : true"
            type="primary"
            @click="handleAdd"
          >确定</el-button
          >
        </span>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { getPageList } from '@/api/system'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'RedPersonPaymentInformation',
  components: {
    CommonTable
  },
  props: {
    ncId: {
      type: [String, Number],
      default: ''
    },
    ncName: {
      type: String,
      default: ''
    },
    show: {
      type: Boolean,
      default: true
    },
    celebrityId: {
      type: [String, Number],
      default: ''
    },
    disabled: {
      type: Boolean,
      default: false
    },
    row: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1
      }, // 搜索条件
      nc_id: this.ncId,
      nc_name: this.ncName,
      list: [],
      currentSelectItem: {},
      formdata: {},
      dialogTableVisible: false,
      moldList: [],
      baseInfo: {},
      loading: false,
      type: '',
      fieldConf: {}
    }
  },

  watch: {
    // 监听ncId变化
    ncId(newVal, oldVal) {
      this.nc_id = newVal
      this.moldList = []
      this.getForm()
    },
    // 监听ncName变化
    ncName(newVal, oldVal) {
      this.nc_name = newVal
      this.moldList = []
      this.getForm()
    }
  },
  created() {
    this.getForm()
  },

  methods: {
    /**
     * @description: 远程搜索下拉数据源回显
     * @param {type}
     * @return {type}
     */
    getForm() {
      this.moldList.push({ id: this.nc_id, splicingT: this.nc_name })
      if (this.nc_id && this.nc_name) {
        this.currentSelectItem = this.row || {}
      }
    },

    /**
     * @description: 打开弹框
     * @param {type}
     * @return {type}
     */
    handleOpen() {
      this.$nextTick(() => {
        this.$set(this.formdata, 'selectId', this.row.celebrity_receivables_id)
        this.getList()
        this.dialogTableVisible = true
      })
    },

    /**
     * @description: 搜索
     * @param {type}
     * @return {type}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
     * @description: 列表
     * @param {type}
     * @return {type}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },

    // 获取列表
    getList(data = {}) {
      this.listLoading = true
      this.listQuery.celebrity_id = this.celebrityId
      let listQuery = {}
      if (data.tableListQuery) {
        listQuery = Object.assign(this.listQuery, data.tableListQuery) // data.tableListQuery是翻页后commonTable组件带回参数
      } else {
        listQuery = { ...this.listQuery }
      }
      const { page_size, page_no } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        docModel: 'CelebPromoteRecordModule',
        queryName: 'CelebPromoteReceivablesPageList',
        ...PageInfo,
        query: listQuery
      }
      getPageList(params)
        .then((res) => {
          if (res.data.res_status_code === '0') {
            const { data_list, total_count, field_conf } = res.data.res_content
            if (this.type === 'remote') {
              this.moldList = this.splicingTogether(data_list)
            } else {
              this.total = total_count
              this.fieldConf = field_conf
              this.list = this.splicingTogether(data_list)
            }
          } else {
            this.$message.error(res.data.res_message)
          }
        })
        .finally(() => {
          this.type = ''
          this.listLoading = false
        })
    },

    // 拼接商务联系人
    splicingTogether(list) {
      const updatedList = list.map((item) => {
        let splicingT
        if (item.receivales_type === '10') {
          // 判断id_code是否为空
          if (!item.id_code) {
            splicingT = `${item.business_user_name}`
            return { ...item, splicingT }
          }
          const lastFourIdCode = item.id_code.slice(-4)
          const firstFourIdCode = item.id_code.slice(0, 4)
          splicingT = `${item.business_user_name}(${lastFourIdCode}*${firstFourIdCode})`
        } else{
          splicingT = `${item.business_user_name}(${item.account})`
        }
        return { ...item, splicingT }
      })
      return updatedList
    },

    /**
     * @description: 单选
     * @param {type}
     * @return {type}
     */
    handleCurrentChange({ row }) {
      this.currentSelectItem = row
      this.$set(this.formdata, 'selectId', row.id)
      this.$emit('update:ncId', row.id)
      this.$emit('update:ncName', row.splicingT)
    },

    /**
     * @description: 确认
     * @param {type}
     * @return {type}
     */
    handleAdd() {
      this.$emit('select', this.currentSelectItem)
      this.dialogTableVisible = false
    },

    /**
     * @description: 远程搜索
     * @param {type}
     * @return {type}
     */
    remoteMethod(query) {
      if (query !== '') {
        this.type = 'remote'
        this.getList()
      }
    },

    /**
     * @description: 远程搜索下拉获取code对应那么name
     * @param {type}
     * @return {type}
     */
    handleChange(item) {
      let activeItem = {}
      this.moldList.forEach((element) => {
        if (element.id === item) {
          activeItem = element
        }
      })
      this.currentSelectItem = activeItem
      this.$emit('select', activeItem)
      this.$emit('update:ncId', activeItem.id)
      this.$emit('update:ncName', activeItem.splicingT)
    },

    // 调整红人库详情
    goJumpHandle() {
      this.dialogTableVisible = false
      // 跳转到红人库详情
      const url = `${window.location.origin}/#/media/internetCelebrityDetail?id=${this.celebrityId}&t=${+new Date()}&parent_t=${this.$route.query.t}&backUrl=internetCelebrityBlackList`
      window.open(url)
    }
  }
}
</script>
<style scoped>
.chooseMain >>> .el-input__suffix .el-input__validateIcon {
  display: none !important;
}
.lable {
  width: 80px;
  display: block;
  text-align: right;
}
.calculation_table {
  color: #6e8af9;
    cursor: pointer;
    position: absolute;
    top: 42px;
    right: 65px;
  }
</style>
