<template>
  <!-- 渠道等级配置 -->
  <div class="app-container">
    <div class="filter-container">
      <el-cascader v-trim v-model="listQuery.group_channel_id" :props="defaultProps" :options="options" clearable placeholder="选择渠道" class="filter-item" style="width:150px;" />
      <el-select v-trim v-model="listQuery.owner_id" clearable filterable placeholder="选择组长" style="width:150px;" class="filter-item">
        <el-option v-for="item in groupLeaderList" :key="item.owner_id" :label="item.owner_name" :value="item.owner_id"/>
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.team_members_id"
        clearable
        filterable
        placeholder="选择组员"
        style="width:150px;"
        class="filter-item"
      >
        <el-option
          v-for="item in groupPeopleList"
          :key="item.sales_unit_no_int"
          :label="item.sales_unit_name"
          :value="item.sales_unit_no_int"
        />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.team_shop_no"
        clearable
        filterable
        placeholder="选择店铺"
        style="width:150px;"
        class="filter-item"
      >
        <el-option
          v-for="item in shopList"
          :key="item.sales_unit_no_var"
          :label="item.sales_unit_name"
          :value="item.sales_unit_no_var"
        />
      </el-select>
      <el-input
        v-trim
        v-model="listQuery.team_name"
        clearable
        filterable
        placeholder="请输入组名"
        style="width:200px;"
        class="filter-item"
      />
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-search"
        @click="handleFilter"
      />
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-plus"
        @click="handleAddGroup"
      >创建渠道小组</el-button
      >
      <el-button
        v-waves
        :loading="btnLoad"
        :disabled="btnLoad"
        class="filter-item"
        type="default"
        round
        icon="el-icon-download"
        @click="handleExport"
      >导出</el-button
      >
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :height="height"
      :key="0"
      :data="list"
      class="tableStyle2"
      border
      fit
      stripe
      highlight-current-row
      @row-contextmenu="openMenu"
      style="width:100%;"
      @header-contextmenu="openHeaderMenu"
      header-cell-class-name="headerstyle2"
      @header-dragend="handleDragent"
    >
      <template v-for="(item, index) in field_conf.field_list">
        <el-table-column
          v-if="item.field_code == 'sales_unit_name'"
          :label="item.field_name"
          :key="index"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width ? item.field_width : ''"
          sortable
        >
          <template slot-scope="scope">
            <div class="cp">
              <span v-if="scope.row.children_count>1" class="blue">({{ scope.row.children_count }})</span>
              <span>{{ scope.row.sales_unit_name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          v-else
          :label="item.field_name"
          :key="index"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width ? item.field_width : ''"
          sortable
        >
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
    <HeaderContextmenu
      ref="headerMenu"
      :method="field_conf.function_method"
      @refresh="getList"
    />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item v-if="activeTableRow.children_count>1" size="mini" icon="el-icon-folder" @click.native="handleLook(activeTableRow)">
          <span>查看详情</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-delete"
          @click.native="handleDel(activeTableRow)"
        >
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log
            :id="activeTableRow.id"
            title="操作记录"
            show-type="text"
            type="bcst_group_unit_change"
          />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="渠道小组"
      width="800px"
      top="10vh"
    >
      <el-form
        ref="group_info"
        :model="group_info"
        :rules="rules1"
        label-width="80px"
        label-position="right"
      >
        <el-form-item label="小组名" prop="group_name">
          <el-input
            v-trim
            v-model="group_info.group_name"
            placeholder="输入小组名"
            clearable
            style="width:100%;"
            @change="handleCheckName"
          />
        </el-form-item>
        <el-form-item label="渠道" prop="channel_list">
          <el-cascader v-trim v-model="group_info.channel_list" :props="defaultProps2" :options="options" clearable placeholder="选择渠道" style="width:100%;" />
        </el-form-item>
        <el-form-item label="组长" prop="owner">
          <el-select
            v-trim
            v-model="group_info.owner"
            :remote-method="remoteMethod"
            :loading="queryLoading"
            clearable
            filterable
            remote
            placeholder="选择组长"
            style="width:100%;"
          >
            <el-option
              v-for="item in leaderList"
              :key="item.code"
              :label="item.name"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="排序">
          <el-input-number
            v-trim
            :controls="false"
            v-model="group_info.sort"
            :min="0"
            clearable
            filterable
            placeholder="请填写排序值，数值越小越靠前"
            class="inputNum"
          />
        </el-form-item>
        <el-form-item label="分组类型" prop="grouping_type">
          <el-radio-group
            v-trim
            v-model="group_info.grouping_type"
            @change="typeChange"
          >
            <el-radio :label="0">店铺</el-radio>
            <el-radio :label="1">组员</el-radio>
          </el-radio-group>
        </el-form-item>
        <div>
          <el-form-item
            :label="group_info.grouping_type == 0 ? '关联店铺' : '添加组员'"
          >
            <el-col>
              <div>
                <span
                >（已选择{{
                  group_info.sales_unit_list
                    ? group_info.sales_unit_list.length
                    : 0
                }}个）</span
                >
                <span
                  class="primarycolor cp"
                  @click="handleEditShop"
                >选择{{ typeName }}</span
                >
              </div>
              <draggable :list="group_info.sales_unit_list" class="groupInfo" @update="checkMove">
                <div v-for="(item,index) in group_info.sales_unit_list" :key="index" class="groupItem cp">
                  <el-popover content="按住拖动可排序" popper-class="drag pd10" placement="top" trigger="focus">
                    <div slot="reference">
                      <span>{{ item.sales_unit_name }}</span>
                      <i v-if="item.sales_unit_name" class="el-icon-close iconClas" @click="delGroupInfo(item,index)"></i>
                    </div>
                  </el-popover>
                </div>
              </draggable>
            </el-col>
          </el-form-item>
        </div>
        <el-form-item label="备注">
          <el-input
            v-trim
            v-model="group_info.remarks"
            placeholder="请输入备注"
            style="width:100%;"
          />
        </el-form-item>
        <el-checkbox v-trim v-model="checked">继续创建渠道小组</el-checkbox>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button
          v-waves
          :loading="btnLoading"
          type="primary"
          @click="submitApply('ruleForm')"
        >保存</el-button
        >
      </div>
    </el-dialog>
    <el-dialog :title="detailFlag==0?'店铺详情':'组员详情'" :visible.sync="dialogDetailVisible" :width="group_info.sales_unit_list&&group_info.sales_unit_list.length>10?'1120px':'650px'" :append-to-body="true">
      <span v-for="(item,index) in group_info.sales_unit_list" :key="index" :style="{'width':(detailFlag==0?'250px':'100px')}" class="detail">{{ item.sales_unit_name }}</span>
    </el-dialog>
    <!-- 选择店铺或组员 -->
    <BrandCheckList ref="BrandCheckList" :type-name="typeName" :group-list="group_info.sales_unit_list" :func-name="funcName" :select-id="selectId" :select-name="selectName" :has-code="hasCode" @handleUpdateList="handleUpdateList"/>
  </div>
</template>
<script>
import '@/styles/brandTarget/index.scss'
import Api from '@/api/brandTarget/channelLevel'
import ApiList from '@/api/brandTarget/brandCheckList'
import ApiCommon from '@/api/brandTarget/common'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
import draggable from 'vuedraggable'
import BrandCheckList from '../components/BrandCheckList'
export default {
  name: 'ChannelLevel',
  components: {
    Pagination,
    Contextmenu,
    HeaderContextmenu,
    Log,
    draggable,
    BrandCheckList
  },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    var checkName = (rule, value, callback) => {
      setTimeout(() => {
        if (this.group_info.group_name === '') {
          return callback(new Error('请填写小组名'))
        } else if (this.checkIsExist) {
          return callback(new Error('注：小组名已存在，请重新命名！'))
        } else {
          callback()
        }
      }, 500)
    }
    return {
      activeTableRow: {},
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        group_channel_id: []
      },
      dialogVisible: false,
      list: [],
      field_conf: {},
      defaultProps: {
        value: 'group_id',
        label: 'group_name',
        children: 'two_levels',
        checkStrictly: true
      },
      defaultProps2: {
        value: 'group_id',
        label: 'group_name',
        children: 'two_levels'
      },
      group_channel: [],
      groupLeaderList: [],
      groupPeopleList: [],
      leaderList: [],
      shopList: [],
      options: [],
      queryLoading: false,
      group_info: {
        id: 0,
        group_name: '',
        channel_list: [],
        owner: '',
        sort: '',
        remarks: '',
        grouping_type: undefined
      },
      rules1: {
        group_name: [{ validator: checkName, trigger: 'blur' }],
        channel_list: [
          { required: true, message: '请选择渠道', trigger: 'change' }
        ],
        owner: [{ required: true, message: '请选择组长', trigger: 'change' }],
        grouping_type: [
          { required: true, message: '请选择分组类型', trigger: 'change' }
        ]
      },
      btnLoading: false,
      typeName: '',
      selectName: '',
      hasCode: 1,
      selectId: undefined,
      funcName: undefined,
      checkIsExist: false,
      checked: false,
      createGroupPeopleList: [], // 创建渠道小组时组员list
      createGroupShopList: [], // 创建渠道小组时店铺list
      isExist: false,
      btnLoad: false,
      dialogDetailVisible: false,
      detailFlag: ''
    }
  },
  computed: {
    grouping_type() {
      if (this.group_info.grouping_type == 0) {
        return 0
      } else {
        return 1
      }
    }
  },
  watch: {
    dialogVisible(newValue, oldValue) {
      this.watchGroupType()
    }
  },
  created() {
    this.getList()
    this.getGroupOwnerList()
    this.getSalesUnitShopList()
    this.getSalesUnitPeopleList()
    this.getGroupList()
  },
  methods: {
    // 查询列表页组长list
    getGroupOwnerList() {
      Api.GetGroupOwnerList().then(res => {
        if (res.data.res_status_code == 0) {
          this.groupLeaderList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取渠道list
    getGroupList() {
      ApiCommon.GetGroupList().then(res => {
        if (res.data.res_status_code == 0) {
          this.options = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 组员列表
    getSalesUnitPeopleList(Id) {
      Api.GetSalesUnitPeopleList({ group_sfc_id: Id }).then(res => {
        if (res.data.res_status_code == 0) {
          const list = res.data.res_content
          if (Id) {
            this.createGroupPeopleList = JSON.parse(JSON.stringify(list))
            this.$set(this.group_info, 'sales_unit_list', list)
          } else {
            this.$set(this, 'groupPeopleList', list)
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 店铺列表
    getSalesUnitShopList(Id) {
      Api.GetSalesUnitShopList({ group_sfc_id: Id }).then(res => {
        if (res.data.res_status_code == 0) {
          const list = res.data.res_content
          if (Id) {
            this.$set(this.group_info, 'sales_unit_list', list)
            this.createGroupShopList = JSON.parse(JSON.stringify(list))
          } else {
            this.$set(this, 'shopList', list)
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      if (this.listQuery.group_channel_id.length > 0) {
        listQuery.group_channel_id = listQuery.group_channel_id[listQuery.group_channel_id.length - 1]
      } else {
        listQuery.group_channel_id = ''
      }
      Api.GetSalesGroupInfoList(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.field_conf = res.data.res_content.field_conf
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    handleExport() {
      this.btnLoad = true
      Api.ExportSalesGroupInfoList(this.listQuery)
        .then(res => {
          this.btnLoad = false
          if (res.data.res_status_code == 0) {
            window.open(res.data.res_content)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
        .catch(res => {
          this.btnLoad = false
        })
    },
    handleAddGroup() {
      this.getGroupList()
      this.type = 'create'
      this.dialogVisible = true
      this.getGroupPersonPageList()
      this.$set(this.group_info, 'id', 0)
      this.$set(this.group_info, 'group_name', '')
      this.$set(this.group_info, 'channel_list', [])
      this.$set(this.group_info, 'owner', '')
      this.$set(this.group_info, 'sort', undefined)
      this.$set(this.group_info, 'grouping_type', 0)
      this.$set(this.group_info, 'sales_unit_list', [])
      this.$set(this.group_info, 'remarks', '')
      this.$set(this.group_info, 'is_up_related', false)
      this.$set(this, 'checked', false)
      this.$nextTick(() => {
        this.$refs['group_info'].clearValidate()
      })
      this.createGroupPeopleList = []
      this.createGroupShopList = []
    },
    // 获取店铺或组员list
    getUnitList(Id, type) {
      if (type == 0) {
        this.getSalesUnitShopList(Id)
      } else {
        this.getSalesUnitPeopleList(Id)
      }
    },
    // 查看详情
    async handleLook(row) {
      await this.getUnitList(row.id, row.grouping_type)
      this.$nextTick(() => {
        this.detailFlag = row.grouping_type
        this.dialogDetailVisible = true
      })
    },
    // 修改
    async handleEdit(row) {
      this.type = 'edit'
      await this.getUnitList(row.id, row.grouping_type)
      if (row.owner) {
        await this.getGroupPersonPageList(row.owner_name)
        this.group_info.owner = row.owner
      }
      this.group_info.id = row.id
      this.group_info.group_name = row.team_name
      this.group_info.sort = row.sort
      this.group_info.channel_list = []
      this.group_info.channel_list[0] = row.one_level_channel_id
      this.group_info.channel_list[1] = row.two_level_channel_id
      this.group_info.grouping_type = row.grouping_type
      this.group_info.remarks = row.remarks
      this.$nextTick(() => {
        this.dialogVisible = true
      })
    },
    // 删除
    handleDel(row) {
      const msg = row.sales_unit_name ? '无法删除组，因组内有组员及店铺信息，请先删除' : '确定删除组吗?</br>删除后，仅保留组内历史数据！'
      this.$confirm(msg, {
        dangerouslyUseHTMLString: true,
        showCancelButton: !row.sales_unit_name,
        confirmButtonText: row.sales_unit_name ? '关闭' : '确定',
        cancelButtonText: '取消',
        center: true
      })
        .then(() => {
          if (!row.sales_unit_name) {
            Api.DeleteGroupById({ id: row.id }).then(response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: 'suceess',
                  message: '删除成功'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          }
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },
    // 验证小组名是否存在
    handleCheckName(val) {
      if (val) {
        Api.CheckGroupNameIsExist({
          group_name: val,
          id: this.group_info.id
        }).then(res => {
          if (res.data.res_content) {
            this.$set(this, 'checkIsExist', true)
          } else {
            this.$set(this, 'checkIsExist', false)
          }
        })
      }
    },
    // 组长list
    getGroupPersonPageList(query) {
      this.queryLoading = true
      ApiList.GetGroupPersonPageList({
        name: query,
        page_size: 20,
        page_no: 1
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.queryLoading = false
          this.leaderList = res.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    checkMove(e) {},
    // 组长模糊搜索
    remoteMethod(query) {
      if (query !== '') {
        this.getGroupPersonPageList(query)
      } else {
        this.leaderList = []
        this.group_info.owner = ''
      }
    },
    // 选择店铺
    handleEditShop() {
      this.$refs.BrandCheckList.handleOpen()
    },
    // 选择后更新组员/店铺列表
    handleUpdateList(arr) {
      this.$set(this.group_info, 'sales_unit_list', arr)
    },
    typeChange() {
      this.watchGroupType()
      this.$set(this.group_info, 'sales_unit_list', [])
      this.changeFlag = true
    },
    // 删除店铺/组员
    delGroupInfo(row, index) {
      this.group_info.sales_unit_list.splice(index, 1)
    },
    // 检验组员/店铺是否在其他组
    async checkGroupInfo(id, type, list) {
      await Api.GetExistUnitList({
        id: id,
        grouping_type: type,
        sales_unit_list: list
      }).then(res => {
        if (res.data.res_content) {
          this.isExist = true
        } else {
          this.isExist = false
        }
      })
    },
    // 对比是否修改过组员/店铺
    async comparisonGroup(group_info) {
      let confirmFlag = true // 弹框标记
      const nameList = [] // 原有name
      const delList = [] // 删除list
      const addList = [] // 添加list
      const newNameList = [] // 更改过的name
      const list = group_info.sales_unit_list
      if (group_info.grouping_type == 0) {
        this.createGroupShopList.forEach(item => {
          nameList.push(item.sales_unit_name)
        })
      } else if (group_info.grouping_type == 1) {
        this.createGroupPeopleList.forEach(item => {
          nameList.push(item.sales_unit_name)
        })
      }
      if (list && list.length > 0) {
        list.forEach(item => {
          newNameList.push(item.sales_unit_name)
          // 与原有list比较，不在原有list是新增
          if (nameList.indexOf(item.sales_unit_name) < 0) {
            addList.push(item.sales_unit_name)
          }
        })
      }
      if (group_info.grouping_type == 0) {
        this.createGroupShopList.forEach(item => {
          if (newNameList.indexOf(item.sales_unit_name) < 0) {
            delList.push(item.sales_unit_name)
          }
        })
      } else if (group_info.grouping_type == 1) {
        this.createGroupPeopleList.forEach(item => {
          // 原有list与新的list比较，不在新list是删除
          if (newNameList.indexOf(item.sales_unit_name) < 0) {
            delList.push(item.sales_unit_name)
          }
        })
      }
      if (addList.length > 0 || delList.length > 0) {
        await this.checkGroupInfo(
          group_info.id,
          group_info.grouping_type,
          group_info.sales_unit_list
        )
        group_info.is_up_related = true
        this.$nextTick(() => {
          const addMsg = addList.join(',')
          const delMsg = delList.join(',')
          if (delList.length > 0 && addList.length > 0) {
            confirmFlag = true
            var msg2 = `<p style="text-align:center">确定对以下数据进行操作吗？</p><p style="text-align:left">新增：${addMsg}</p><p style="text-align:left">删除：${delMsg}</p>`
          } else {
            if (addList && addList.length > 0) {
              if (this.isExist) {
                confirmFlag = true
                var msg2 = `<p class="alignC">新增："${addMsg}"</p><p>确定新增后，将从原始组中删除，未来销售额也将记录于新组中！</p>`
              } else {
                confirmFlag = false
                this.saveGroup(group_info)
              }
            } else if (delList && delList.length > 0) {
              confirmFlag = true
              var msg2 = `<p>删除：${delMsg}</p><p>删除后，小组内未来数据会发生大幅度变动！</p>`
            }
          }
          if (confirmFlag) {
            this.$confirm(msg2, {
              customClass: 'msgGroupBox',
              dangerouslyUseHTMLString: true,
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              center: true
            })
              .then(() => {
                this.saveGroup(group_info)
              })
              .catch(() => {
                this.$message({
                  type: 'info',
                  message: '已取消'
                })
              })
          }
        })
      } else {
        if (this.changeFlag) {
          group_info.is_up_related = true
        } else {
          group_info.is_up_related = false
        }
        this.saveGroup(group_info)
      }
    },
    submitApply() {
      this.$refs['group_info'].validate(valid => {
        if (valid) {
          const group_info = Object.assign({}, this.group_info)
          group_info.one_level_channel_id = group_info.channel_list[group_info.channel_list.length - 2]
          group_info.parent_group_id = group_info.channel_list[group_info.channel_list.length - 1]
          delete group_info.channel_list
          if (group_info.sales_unit_list && group_info.sales_unit_list.length > 0) {
            group_info.sales_unit_list.forEach((item, index) => {
              item.sort = index + 1
            })
          }
          this.comparisonGroup(group_info)
        }
      })
    },
    saveGroup(group_info) {
      this.btnLoading = true
      if (this.type == 'create') {
        delete group_info.is_up_related
      }
      Api.SaveSalesGroupInfo(group_info).then(response => {
        this.btnLoading = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          if (this.checked) {
            this.handleAddGroup()
          } else {
            this.dialogVisible = false
          }
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    watchGroupType() {
      if (this.grouping_type == 0) {
        this.typeName = '店铺'
        this.funcName = 'getShopList'
        this.selectId = 'sales_unit_no_var'
        this.selectName = 'sales_unit_name'
        this.createGroupPeopleList = []
      } else {
        this.typeName = '组员'
        this.funcName = 'getPeopleList'
        this.selectId = 'sales_unit_no_int'
        this.selectName = 'sales_unit_name'
        this.createGroupShopList = []
      }
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    }
  }
}
</script>
<style lang="scss" scoped>
.groupInfo {
  border: 1px solid #dcdfe6;
  border-radius: 5px;
  min-height: 150px;
  max-height: 300px;
  overflow-y: auto;
  padding: 3px;
  margin-top: 10px;
  .groupItem {
    border: 1px solid #dcdfe6;
    border-radius: 15px;
    float: left;
    padding: 1px 5px;
    margin: 5px 10px 0 0;
  }
  .groupItem:hover {
    background: rgba($color: #000000, $alpha: 0.3);
    color: #fff;
  }
}
/deep/.inputNum {
  width: 100%;
  .el-input__inner {
    text-align: left;
  }
}
.msgGroupBox {
  width: 470px !important;
  .el-message-box__message p {
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    white-space: nowrap !important;
  }
}
.drag{
  min-width: 120px;
}
.detail{
  display: inline-block;
  color: var(--common_color);
  margin: 0 20px 5px 0;
  vertical-align: top;
}
</style>

