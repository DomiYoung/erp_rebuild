<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select
        :remote-method="remoteMethod"
        v-trim v-model="listQuery.brand_name"
        :loading="queryLoading"
        filterable
        remote
        clearable
        placeholder="请输入品牌名称"
        class="filter-item"
      >
        <el-option
          v-for="item in brandsList"
          :key="item.brand_code"
          :label="item.brand_name"
          :value="item.brand_name"
        />
      </el-select>
      <el-input
        v-trim v-model="listQuery.wdt_spec_no"
        placeholder="请输入商品编码"
        class="filter-item"
        clearable
        filterable
        style="width: 200px;"
      />
      <el-input
        v-trim v-model="listQuery.goods_name"
        placeholder="请输入商品名称"
        class="filter-item"
        clearable
        filterable
        style="width: 200px;"
      />
      <!-- 新增推送渠道类型 -->
      <el-select
        v-trim v-model="listQuery.channel_type"
        class="filter-item "
        style="width: 200px; margin-right: 10px; "
        filterable
        clearable
        placeholder="请选择推送渠道类型"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in currencyList"
          :key="item.value"
          :value="item.value"
          :label="item.name"
        />
      </el-select>

      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-search"
        @click="handleFilter"
      >搜索</el-button>
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-plus"
        @click="handleAdd"
      >新增</el-button>
      <el-button
        v-waves
        :disabled="multiple > 0 ? false : true"
        class="filter-item test"
        type="primary"
        icon="el-icon-edit"
        @click="batchSetting"
      >批量设置推送渠道类型</el-button>
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-download"
        @click="handleExport"
      >导出</el-button>
      <el-button
        v-waves
        :loading="pushLoading"
        class="filter-item test"
        type="primary"
        icon="el-icon-edit"
        @click="multiplePush"
      >手动批量推送</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="0"
      :data="list"
      :height="height"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @selection-change="handleSelectionChange"
    >
      <el-table-column
        type="selection"
        width="55"
      />
      <el-table-column
        label="品牌"
        prop="brand_name"
        align="left"
        width="200"
        sortable
      >
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="商品编码"
        prop="wdt_spec_no"
        align="left"
        width="200"
        sortable
      >
        <template slot-scope="scope">
          <span>{{ scope.row.wdt_spec_no }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="商品名称"
        prop="goods_name"
        align="left"
        sortable
      >
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="推送渠道类型"
        prop="channel_name "
        align="center"
        width="150"
        sortable
      >
        <template slot-scope="scope">
          <div style="text-align：center">
            <!-- 线上线下 -->
            <span v-show="scope.row.channel_type == 3">
              <span>
                <tag :scene="'success'">{{ scope.row.channel_name.split(",")[0] }}</tag>
              </span>
              <span>
                <tag :scene="'wait'">{{ scope.row.channel_name.split(",")[1] }}</tag>
              </span>
            </span>
            <!-- 线上 -->
            <span
              v-show="scope.row.channel_type == 1"
              class="constant"
            >
              <tag :scene="'success'">{{ scope.row.channel_name }}</tag>
            </span>
            <!-- 线下 -->
            <span
              v-show="scope.row.channel_type == 2"
              class="tab_active"
            >
              <tag :scene="'wait'">{{ scope.row.channel_name }}
              </tag>
            </span>
            <!-- 未启用 -->
            <span
              v-show="scope.row.channel_type == 0"
              class="outOfStock"
            >
              <tag :scene="'danger'">{{ scope.row.channel_name }}
              </tag>
            </span>
          </div>
        </template>
      </el-table-column>
      <el-table-column
        label="箱规"
        prop="quantity"
        align="left"
        width="100"
        sortable
      >
        <template slot-scope="scope">
          <span>{{ scope.row.quantity }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="创建人"
        prop="create_user_name"
        align="left"
        width="100"
        sortable
      >
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="创建时间"
        prop="create_time"
        align="left"
        width="150"
        sortable
      >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.create_time) }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="更新人"
        prop="update_user_name"
        align="left"
        width="100"
        sortable
      >
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="更新时间"
        prop="update_time"
        align="left"
        width="150"
        sortable
      >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.update_time) }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="editpush(activeTableRow)"
        >
          <span>编辑推送渠道类型</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit-outline"
        >
          <!-- <span>操作日志</span> -->
          <Log
            :id="activeTableRow.id"
            title="操作日志"
            show-type="text"
            type="acf_sku_track_config_tbl"
          />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 批量编辑 -->
    <el-dialog
      :title="customStatus==1?'新增': '编辑' "
      :visible.sync="batcheditPopUp"
      :append-to-body="true"
      width="1000px"
    >
      <div
        v-show="customStatus==1"
        class="filter-container"
      >
        <el-select
          :remote-method="remoteMethod"
          v-trim v-model="formdata.brand_name"
          :loading="queryLoading"
          filterable
          remote
          clearable
          placeholder="请输入品牌名称"
          class="filter-item"
        >
          <el-option
            v-for="item in brandsList"
            :key="item.brand_code"
            :label="item.brand_name"
            :value="item.brand_name"
          />
        </el-select>
        <el-input
          v-trim v-model="formdata.wdt_spec_no"
          placeholder="请输入商品编码"
          class="filter-item"
          clearable
          filterable
          style="width: 200px;"
        />
        <el-input
          v-trim v-model="formdata.goods_name"
          placeholder="请输入商品名称"
          class="filter-item"
          clearable
          filterable
          style="width: 200px;"
        />
        <el-button
          v-waves
          class="filter-item"
          type="primary"
          icon="el-icon-search"
          @click="handleAddSku"
        >搜索</el-button>
      </div>
      <el-button
        v-show="customStatus==0"
        class="filter-item but"
        type="primary"
        icon="el-icon-delete"
        @click="Removal"
      >批量去除</el-button>
      <el-table
        v-loading="detailoading"
        key="1"
        ref="multipleTable"
        :data="multipleSelection"
        :row-key="getRowKey"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        height="500px"
        header-cell-class-name="headerstyle"
        @selection-change="handleGetMultipleSelection"
      >

        <el-table-column
          v-if="customStatus==0 || customStatus==1"
          :key="Math.random()"
          :reserve-selection="true"
          type="selection"
          width="40"
        />
        <el-table-column
          label="品牌"
          prop="brand_name"
          align="left"
          width="200"
          sortable
        >
          <template slot-scope="scope">
            <span>{{ scope.row.brand_name }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="商品编码"
          prop="wdt_spec_no"
          align="left"
          width="200"
          sortable
        >
          <template slot-scope="scope">
            <span>{{ scope.row.wdt_spec_no }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="商品名称"
          prop="goods_name"
          align="left"
          sortable
        >
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <!-- 线上 -->
        <el-table-column
          label=""
          width="80"
          align="center"
        >
          <template
            slot="header"
            slot-scope="scope"
          >
            <span v-if="customStatus==2">
              线上
            </span>
            <el-checkbox
              v-if="customStatus==0 || customStatus==1"
              :scope="scope"
              v-trim v-model="is_Offline_CheckAll"
              :true-label="1"
              :false-label="0"
              @change="editAll(is_Offline_CheckAll,0)"
            >线上</el-checkbox>
          </template>
          <template slot-scope="scope">
            <el-checkbox
              v-trim v-model="scope.row.is_online"
              :true-label="1"
              :false-label="0"
              @change="editRadio"
            />
          </template>
        </el-table-column>
        <!-- 线下 -->
        <el-table-column
          label=""
          width="80"
          align="center"
        >
          <template
            slot="header"
            slot-scope="scope"
          >
            <span v-if="customStatus==2">
              线下
            </span>
            <el-checkbox
              v-if="customStatus==0 || customStatus==1"
              :scope="scope"
              v-trim v-model="is_Online_CheckAll"
              :true-label="1"
              :false-label="0"
              @change="editAll(is_Online_CheckAll,1)"
            >线下</el-checkbox>
          </template>
          <template slot-scope="scope">
            <el-checkbox
              :true-label="1"
              :false-label="0"
              v-trim v-model="scope.row.is_offline"
              @change="editRadio"
            />
          </template>
        </el-table-column>
        <!-- 去除 -->
        <el-table-column
          v-if="customStatus==0"
          :key="Math.random()"
          label="去除"
          align="center"
          width="80"
        >
          <template slot-scope="scope">
            <el-button @click.native="deleteSingle(scope.$index)">
              <i class="el-icon-delete"></i>
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <div style="margin-bottom:-30px;margin-top:15px">
        <pagination
          v-if="customStatus == 1 "

          :total="detailTotal"
          :page.sync="listQuery.page_no"
          :limit.sync="listQuery.page_size"
          @pagination="getDetail"
        />
      </div>
      <div
        slot="footer"
        class="dialog-footer"
      >
        <el-button @click="batcheditPopUp =false">取消</el-button>
        <!-- 编辑保存 -->
        <el-button
          v-if="customStatus==0||customStatus==2"
          :loading="btnLoading"
          type="primary"
          @click="editPushSave()"
        >保存</el-button>
        <!-- 新增保存 -->
        <el-button
          v-if="customStatus==1"
          :loading="btnLoading"
          type="primary"
          @click="saveSubmit()"
        >保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  QuerySkuTrackConfig, // 查询配置列表
  ExportSkuTrackConfig, // 导出
  QuerySkuList, // 查询可添加的sku列表
  SaveSkuTrackConfig, // 保存
  EditSkuChannel, // 编辑推送渠道类型
  PushSkuTrackConfig // 批量推送
} from '@/api/brand'
import { GetBrandList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import { parseTime } from '@/utils/index'
import Log from '@/components/Log'
import { GetBaseDataByCodetype } from '@/api/common' // 公共接口字段
export default {
  name: 'TraceBrand',
  directives: { waves },
  components: { Pagination, Contextmenu, Log },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      disabled: '',
      total: 0,
      addTotal: 0,
      detailTotal: 0,
      queryLoading: false,
      listLoading: false,
      detailoading: false,
      dialogVisible: false,
      listQuery: {
        brand_name: '',
        goods_no: '',
        wdt_spec_no: '',
        goods_name: '',
        channel_type: '',
        order_by: '',
        direction: '',
        page_size: 50,
        page_no: 1
      },
      formdata: {
        brand_name: '',
        wdt_spec_no: '',
        goods_name: '',
        page_size: 50,
        page_no: 1
      },
      brandsList: [],
      list: [],
      multipleSelection: [],
      activeTableRow: {},
      multipleSelection: [],
      btnLoading: false,
      multiple: 0, // 当前条数
      currencyList: '', // 公共接口字段
      batcheditPopUp: false, // 批量编辑弹窗
      is_Online_CheckAll: false, // 编辑线上多选框
      is_Offline_CheckAll: false,
      removalBut: [], // 批量去除
      customStatus: 0, // 0 为批量编辑 1为新增,2为单条编辑
      mainListSelection: '', // 主列表多选选中数据
      pushLoading: false
    }
  },
  created() {
    this.getList()
    this.getInfo()
  },
  methods: {
    parseTime,
    // 主列表数据
    getList() {
      this.listLoading = true
      QuerySkuTrackConfig(this.listQuery).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 主列表搜索
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 主列表选中状态
    handleSelectionChange(val) {
      this.multipleSelection = val
      this.mainListSelection = val
      this.multiple = val.length
      if (val.length) {
        val.forEach((row) => {
          if (this.$refs.detailTable) { this.$refs.detailTable.toggleRowSelection(row, true) }
        })
      } else {
        if (this.$refs.detailTable) this.$refs.detailTable.clearSelection()
      }
    },
    // 右击编辑按钮编辑推送列表
    editpush(obj) {
      this.customStatus = 2
      this.multipleSelection = [obj]
      this.batcheditPopUp = true
    },
    // 公共接口获取字段  推送渠道类型
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'ACF_ChannelType' }).then(
        (response) => {
          if (response.data.res_status_code == 0) {
            this.currencyList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    // 导出
    handleExport() {
      ExportSkuTrackConfig({
        ...this.listQuery
      }).then((response) => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 批量设置推送渠道类型
    batchSetting() {
      this.customStatus = 0
      this.batcheditPopUp = true
      // 将数据重新赋值
      this.multipleSelection = this.mainListSelection
      this.selectAll(this.multipleSelection)
    },
    // 方法  弹框线上线下全选状态
    selectAll(val) {
      var editOnline = []
      var editOffline = []
      for (var li = 0; li <= val.length - 1; li++) {
        // 将数组里面所有的.is_online拿出来放进新的数组  查找有没有代表的字段
        editOnline.push(val[li].is_online)
        editOffline.push(val[li].is_offline)
      }
      if (editOnline.includes(0)) {
        this.is_Offline_CheckAll = false
      } else {
        this.is_Offline_CheckAll = true
      }
      if (editOffline.includes(0)) {
        this.is_Online_CheckAll = false
      } else {
        this.is_Online_CheckAll = true
      }
    },
    // 弹窗多选事件
    handleGetMultipleSelection(val) {
      this.removalBut = val
      if (this.customStatus == 1) {
        const goods_nos = []
        this.removalBut.forEach((element) => {
          goods_nos.push(element.goods_no)
        })
        this.multipleSelection.forEach((element) => {
          if (goods_nos.indexOf(element.goods_no) < 0) {
            this.$set(element, 'is_offline', 0)
            this.$set(element, 'is_online', 0)
          } else {
            this.$set(element, 'is_offline', 1)
            this.$set(element, 'is_online', 1)
          }
        })
      }
      this.selectAll(this.multipleSelection)
    },
    // 批量去除
    Removal() {
      const ids = []
      this.removalBut.forEach((element) => {
        ids.push(element.id)
      })
      const newMultipleSelection = []
      this.multipleSelection.forEach((element) => {
        if (ids.indexOf(element.id) < 0) {
          newMultipleSelection.push(element)
        }
      })
      this.multipleSelection = newMultipleSelection
      this.$refs.multipleTable.clearSelection()
    },
    // 删除单条
    deleteSingle(index) {
      this.multipleSelection.splice(index, 1)
    },
    // 编辑线上线下单选
    editRadio() {
      this.selectAll(this.multipleSelection)
    },
    // 编辑线下线下全选  val：线上线下全选状态  operationType：当前操作为线上或线下 为1时候线下  为0时候线上
    editAll(val, operationType) {
      if (operationType == 1) {
        for (var li = 0; li <= this.multipleSelection.length - 1; li++) {
          this.multipleSelection[li].is_offline = val
        }
      } else {
        for (var li = 0; li <= this.multipleSelection.length - 1; li++) {
          this.multipleSelection[li].is_online = val
        }
      }
    },
    // 批量编辑保存
    editPushSave() {
      this.btnLoading = true
      EditSkuChannel(this.multipleSelection).then((response) => {
        this.btnLoading = false
        if (response.data.res_status_code == 0) {
          this.editPopUp = false
          this.batcheditPopUp = false
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 全选取消
    cancelall(rows) {
      if (rows) {
        rows.forEach((row) => {
          this.$refs.multipleTable.toggleRowSelection(row)
        })
      } else {
        this.$refs.multipleTable.clearSelection()
      }
      this.is_Offline_CheckAll = false
      this.is_Online_CheckAll = false
    },
    remoteMethod(query) {
      if (query !== '') {
        this.queryLoading = true
        GetBrandList({ brand_name: query }).then((res) => {
          this.queryLoading = false
          if (res.data.res_status_code == 0) {
            this.brandsList = res.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        this.brandsList = []
      }
    },
    getDetail() {
      this.detailoading = true
      QuerySkuList(this.formdata).then((res) => {
        this.detailoading = false
        if (res.data.res_status_code == 0) {
          // 初始化数据 addTotal
          for (
            var li = 0;
            li <= res.data.res_content.data_list.length - 1;
            li++
          ) {
            res.data.res_content.data_list[li].is_online = 0
            res.data.res_content.data_list[li].is_offline = 0
          }
          this.multipleSelection = res.data.res_content.data_list
          this.detailTotal = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleAdd() {
      this.customStatus = 1
      this.is_Online_CheckAll = false
      this.is_Offline_CheckAll = false
      this.batcheditPopUp = true
      this.multipleSelection = []
      this.brandsList = []
      this.formdata.brand_name = ''
      this.formdata.wdt_spec_no = ''
      this.formdata.goods_name = ''
      this.detailTotal = 0
      this.$nextTick(() => {
        // 一直报错
        // this.$refs.multipleTable.doLayout();
        // this.$refs.multipleTable.clearSelection();
      })
    },
    // 搜索新增的sku
    handleAddSku() {
      this.formdata.page_no = 1
      this.getDetail()
    },
    getRowKey(row) {
      return row.goods_id
    },
    // 新增 保存
    saveSubmit() {
      if (this.removalBut.length > 0) {
        this.btnLoading = true
        SaveSkuTrackConfig(this.removalBut).then((response) => {
          this.btnLoading = false
          this.$refs.multipleTable.clearSelection()
          if (response.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '保存成功'
            })
            this.removalBut = []
            this.batcheditPopUp = false
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        this.$message({
          type: 'error',
          message: '请选择要保存的商品'
        })
      }
    },
    /**
     * @description: 批量推送
     * @param {*}
     * @return {*}
     */
    multiplePush() {
      this.pushLoading = true
      PushSkuTrackConfig(this.removalBut).then((response) => {
        this.pushLoading = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '手动批量推送成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/.but {
  margin-bottom: 10px;
}
</style>
