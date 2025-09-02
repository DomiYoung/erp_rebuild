<template>
  <!-- 基础费率 -->
  <div class="tab-main">
    <div class="app-tab-container">
      <split-pane :style="{height:height}" :default-percent="60" split="horizontal">
        <template slot="paneL" style="height:70%">
          <div class="filter-container">
            <el-date-picker
              v-trim v-model="listQuery.time"
              value-format="yyyy-MM-dd"
              style="width: 220px;vertical-align: middle;margin-bottom: 10px;"
              type="daterange"
              range-separator="——"
              start-placeholder="生效时间起"
              end-placeholder="生效时间止"/>

            <el-select
              v-trim v-model="listQuery.logistics_type"
              filterable
              clearable
              placeholder="类型"
              style="width: 100px;"
              class="filter-item">
              <el-option v-for="item in logisticsType" :key="item.name" :label="item.value" :value="item.name"/>
            </el-select>
            <el-select
              v-trim v-model="listQuery.logistics_name"
              filterable
              clearable
              placeholder="请选择结算承运商"
              style="width: 180px;"
              class="filter-item">
              <el-option v-for="item in logisticList" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
            <el-select
              v-trim v-model="listQuery.warehouse_no"
              filterable
              clearable
              placeholder="请选择始发仓库"
              style="width: 200px;"
              class="filter-item">
              <el-option v-for="item in warehouseList" :label="item.name" :key="item.value" :value="item.value"/>
            </el-select>
            <el-select
              v-trim v-model="listQuery.province"
              filterable
              clearable
              placeholder="请选择目的省"
              style="width: 150px;"
              class="filter-item">
              <el-option
                v-for="item in provinceList"
                :key="item.region_id"
                :label="item.region_name"
                :value="item.region_name"/>
            </el-select>
            <el-select
              v-trim v-model="listQuery.request_type"
              filterable
              clearable
              placeholder="请选择结算对象"
              style="width: 150px;"
              class="filter-item"
            >
              <el-option v-for="item in settlementList" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
            <el-input
              v-trim v-model="listQuery.rule_name"
              filterable
              clearable
              placeholder="请输入规则名称"
              style="width: 200px;"
              class="filter-item" />

            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <!-- <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddBasic("express")">新增快递费率</el-button> -->
            <!-- <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddBasic( 'express' )">新增快递费率</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddBasic( 'logistics' )">新增物流费率</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-folder" @click="handleCopyBasic">复制</el-button> -->

            <el-popover
              placement="bottom"
              title="优先级说明"
              width="200"
              trigger="click"
              content="相同生效时间范围，指定店铺优先级高于全部店铺。">
              <el-button v-waves slot="reference" class="filter-item" icon="el-icon-s-flag" style="float:right" >优先级</el-button>
            </el-popover>
          </div>
          <el-table
            v-loading="listLoading"
            ref="table"
            :key="tableKey"
            :data="rateList"
            height="70%"
            border
            fit
            stripe
            highlight-current-row
            style="width: 100%;"
            header-cell-class-name="headerstyle"
            @row-click="handleDetailWeight">
            <!-- @row-contextmenu="openMenu" -->
            <el-table-column label="始发仓库" prop="warehouse_name" align="left" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.warehouse_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="结算承运商" prop="logistics_name" align="center" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.logistics_name }}</span>
                <el-tag v-if="scope.row.logistics_type === 0" type="success">快递</el-tag>
                <el-tag v-if="scope.row.logistics_type === 1" >物流</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="旺店通物流名称" prop="wdt_logistics_name" align="left" sortable>
              <template slot-scope="scope">
                <div v-if="scope.row.wdt_logistics_name_count !== 0">
                  <el-popover
                    placement="bottom"
                    width="200"
                    trigger="hover"
                  >
                    <div >
                      <div v-for="item in scope.row.list_wdt_logistics_name" :key="item">{{ item }}</div>
                    </div>
                    <span v-if="scope.row.wdt_logistics_name_count >1 " slot="reference" style="color:#50cbb3;cursor: pointer;">({{ scope.row.wdt_logistics_name_count }})</span>
                  </el-popover>
                  <span>{{ scope.row.wdt_logistics_name }}</span>

                </div>

              </template>
            </el-table-column>
            <el-table-column label="店铺" prop="shop_name" align="center" sortable>
              <template slot-scope="scope">

                <span v-if="scope.row.shop_type === 1">全部</span>
                <span v-if="scope.row.shop_type === 2"> {{ scope.row.shop_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="结算模式" prop="calculate_order_freight_type_name" align="center" >
              <template slot-scope="scope" slot="header">
                <span>
                  计算模式
                  <el-tooltip :aa="scope" class="item" effect="dark" content="这里指定悬浮提示文字内容" placement="top-start">
                    <div slot="content">
                      续重区间叠加计费：续重重量各区间叠加计算；<br/>
                      续重区间单独计费：续重重量落在哪个区间使用哪个区间的续重价格计算<br/>
                      例：首重1kg，首重价格1元；续重范围1-3kg，续重价格2；续重3-5kg，<br/>
                      续重价格3。发货重量：4kg<br/>
                      续重区间叠加计费：1+（3-1）*2+（4-3）*3=8<br/>
                      续重区间单独计费：1+（4-1）*3=10<br/>
                    </div>
                    <i class= "el-icon-info" style="font-size:18px"> </i>
                  </el-tooltip>
                </span>
              </template>
            </el-table-column>
            <el-table-column label="结算对象" prop="settlement_object_name" align="left" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.settlement_object_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="规则名称" prop="rule_name" align="left" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.rule_name }}</span>
              </template>
            </el-table-column>
            <!-- <el-table-column label="始发仓库" prop="warehouse_name" align="left" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.warehouse_name }}</span>
              </template>
            </el-table-column> -->
            <el-table-column label="目的地" prop="province" align="left" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.province }} {{ scope.row.city }}</span>
              </template>
            </el-table-column>
            <el-table-column label="生效时间" prop="active_date" align="left" width="180px" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.active_date }}</span>
              </template>
            </el-table-column>
            <!-- <el-table-column label="起送价" prop="start_freight" align="left" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.start_freight }}</span>
              </template>
            </el-table-column> -->
            <el-table-column label="更新人" prop="update_name" align="left" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.update_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="更新时间" prop="update_time_yyyymmdd" align="left" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.update_time_yyyymmdd }}</span>
              </template>
            </el-table-column>
          </el-table>
          <pagination
            v-show="total>0"
            :total="total"
            :page.sync="listQuery.page_no"
            :limit.sync="listQuery.page_size"
            @pagination="getList" />
            <!-- <Contextmenu ref="menu" :offset-y="80">
            <div slot="menuList">
              <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
                <span>编辑</span>
              </el-dropdown-item>
              <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
                <span>删除</span>
              </el-dropdown-item>
            </div>
          </Contextmenu> -->
        </template>
        <template slot="paneR">
          <div v-show="showDetailWeight" style="background:white;height:100%;margin-top:10px;">
            <el-tabs v-trim v-model="activeName" type="card" style="margin-top: 20px">
              <el-tab-pane label="基础费率" name="first">
                <el-table
                  v-loading="weightLoading"
                  ref="tablel"
                  :data="weightList"
                  :key="1"
                  border
                  fit
                  stripe
                  highlight-current-row
                  style="width: 100%;"
                  header-cell-class-name="headerstyle">
                  <el-table-column label="首重" prop="weight_range" align="center" sortable>
                    <template slot-scope="scope">
                      <div class="row_flex">
                        <span>首重范围</span>
                        <span>首重价格</span>
                      </div>
                      <div v-for="(item,index) in scope.row.list_first_weight" :key="index" class="row_flex">
                        <span>{{ item.weight_range }}</span>
                        <span>{{ item.first_price }}</span>
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column label="续重" prop="max_weight" align="center" sortable>
                    <template slot-scope="scope">
                      <div class="row_flex">
                        <span>续重范围</span>
                        <span>  续重价格  </span>
                        <span>  刻度标准  </span>
                      </div>
                      <div v-for="(item,index) in scope.row.list_original_weight" :key="index" class="row_flex">
                        <span>{{ item.weight_range }}</span>
                        <span>{{ item.original_price }}</span>
                        <span>{{ item.unit_name }}</span>
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column label="起步价" prop="start_freight" align="center" width="80px" sortable/>
                </el-table>
              </el-tab-pane>
              <el-tab-pane label="操作日志">
                <Log
                  :is-show-more="false"
                  :in-dialog="false"
                  :height="200"
                  :id="detailId"
                  show-type="text"
                  type="oak_logistics_price_config_tbl"
                  detail-type="oak_logistics_price_config_detail_tbl"
                />
              </el-tab-pane>
            </el-tabs>
          </div>
        </template>
      </split-pane>
      <!-- 增加费率 -->
      <el-dialog
        :title="type=='create'? statusType==0? '新增快递费率':'新增物流费率':'编辑运费计费标准'"
        :visible.sync="dialogBillVisible"
        :close-on-click-modal="false"
        :append-to-body="true"
        width="1400px"
        top="5vh">
        <el-form ref="send" :model="formdata" :rules="formRules" label-position="right" label-width="100px">
          <div class="flex_form">

            <el-form-item label="结算承运商" prop="logistics_name">
              <el-select
                v-trim v-model="formdata.logistics_name"
                :disabled="type == 'edit'"
                filterable
                placeholder="请选择结算承运商"
                style="width: 220px;">
                <el-option v-for="item in statusType==1?popUpLogistics:popUpExpress" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
            <el-form-item label="始发仓库" prop="warehouse_no">
              <el-select
                v-trim v-model="formdata.warehouse_no"
                :disabled="type == 'edit'"
                filterable
                placeholder="请选择始发仓库"
                style="width: 220px"
                class="filter-item">
                <el-option v-for="item in warehouseList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
            <el-form-item label="有效期" prop="time">
              <el-date-picker
                v-trim v-model="formdata.time"
                :disabled="type == 'edit'"
                value-format="yyyy-MM-dd"
                style="width: 220px;vertical-align: middle;margin-bottom: 10px;"
                type="daterange"
                range-separator="——"
                start-placeholder="生效时间起"
                end-placeholder="生效时间止"/>
            </el-form-item>
            <el-form-item label="结算对象" prop="request_type">
              <el-select
                v-trim v-model="formdata.request_type"
                :disabled="type == 'edit'||type == 'copyFlag'"
                filterable
                placeholder="请选择结算对象"
                style="width: 220px"
                class="filter-item">
                <el-option v-for="item in settlementList" :key="item.value" :label="item.name" :value="parseInt(item.value)"/>
              </el-select>
            </el-form-item>

          </div>
          <el-form-item v-if="formdata.request_type === 3" label="规则名称" prop="rule_name">
            <el-input
              v-trim v-model="formdata.rule_name"
              :disabled="type == 'edit'"
              placeholder="请输入规则名称"
              filterable
              style="width: 220px"
              class="filter-item" />
          </el-form-item>
          <el-form-item v-if="type == 'edit'" label="目的地">
            <el-input v-trim v-model="formdata.destination" disabled style="width: 220px;"/>
          </el-form-item>
          <el-form-item label="基础费率">
            <el-row>
              <el-col v-show="statusType==1&&type !=='edit'" :span="2" :offset="22"><el-checkbox v-model="checked" :disabled="type == 'edit'" style="margin-left:30px;margin-bottom:10px">起步价</el-checkbox></el-col>
            </el-row>
            <div class="tableStyle">
              <div class="tableTitle">
                <div v-if="type!=='edit'" class="detail text-center bold">目的地</div>
                <div class="d2 text-center bold">首重</div>
                <div class="d3 text-center bold">续重</div>
                <div v-if="checked&&statusType==1" key="0" class="d5 text-center bold">起步价 <el-button :disabled="type == 'edit'" class="el-icon-edit" type="text" @click="batchStartingPrice"/></div>
                <div v-if="type!=='edit'" class="d4 text-center bold">操作</div>
              </div>
              <div v-for="(item,index) in formdata.list_basic_rate" :key="index" class="content">
                <div v-if="type!=='edit'" class="detail border" >
                  <el-button @click="editDestination(item,index)">编辑</el-button>
                  <div v-if="item.list_destination&&item.list_destination.length>0">
                    <div v-for="(el,childIndex) in item.list_destination" :key="childIndex" class="destination">
                      <span>{{ el.province }} {{ el.city }}</span><i
                        class="el-icon-close fz-l cp"
                        @click="handleDelDestination(item.list_destination,index,childIndex,el)"></i>
                    </div>
                  </div>
                </div>
                <div class="d2 border" >
                  <el-table :data="item.firstWeight" class="rateDetail">
                    <el-table-column label="重量范围（不含）" align="center">
                      <template slot-scope="scope">
                        <el-input-number
                          v-trim v-model="scope.row.min_weight"
                          :controls="false"
                          :min="0"
                          :class="[scope.row.tipError==true?'red':'inputNum']"/><span> KG</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="含" align="center">
                      <template slot-scope="scope">
                        <el-input-number
                          v-trim v-model="scope.row.max_weight"
                          :controls="false"
                          :min="0"
                          :class="[scope.row.tipError==true?'red':'inputNum']"/><span> KG</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="首重" align="center">
                      <template slot-scope="scope">
                        <el-input-number
                          v-trim v-model="scope.row.max_weight"
                          :controls="false"
                          :min="0"
                          :class="[scope.row.tipError==true?'red':'inputNum']"
                          disabled/>
                      </template>
                    </el-table-column>
                    <el-table-column label="首重价格" align="center">
                      <template slot-scope="scope">
                        <el-input-number
                          v-trim v-model="scope.row.price"
                          :controls="false"
                          :min="0"
                          :class="[scope.row.tipError==true?'red':'inputNum']"/>
                      </template>
                    </el-table-column>
                    <el-table-column align="center" width="30">
                      <template slot-scope="scope">
                        <span
                          v-if="scope.$index!==0"
                          class="el-icon-remove-outline cp"
                          style="font-size:18px"
                          @click="handleDelfirst(item,scope.row,scope.$index)"></span>
                      </template>
                    </el-table-column>
                  </el-table>
                  <el-button
                    icon="el-icon-circle-plus-outline"
                    style="width:100%;font-size:18px;margin-top: 5px;"
                    @click="handlefirstList(item)"/>
                </div>
                <div class="d3 border">
                  <el-table :data="item.addWeight" class="rateDetail">
                    <el-table-column label="续重范围（不含）" align="center">
                      <template slot-scope="scope">
                        <el-input-number
                          v-trim v-model="scope.row.min_weight"
                          :controls="false"
                          :min="0"
                          :class="[scope.row.tipError?'red':'inputNum']"/><span> KG</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="含" align="center">
                      <template slot-scope="scope">
                        <el-input-number
                          v-trim v-model="scope.row.max_weight"
                          :controls="false"
                          :min="0"
                          :class="[scope.row.tipError?'red':'inputNum']"/><span> KG</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="刻度标准" align="center">
                      <template slot-scope="scope">
                        <el-select v-trim v-model="scope.row.unit" filterable placeholder="刻度标准">
                          <el-option v-for="item in unitList" :key="item.value" :label="item.name" :value="item.value"/>
                        </el-select>
                      </template>
                    </el-table-column>
                    <el-table-column label="续重价格" align="center">
                      <template slot-scope="scope">
                        <el-input-number
                          v-trim v-model="scope.row.price"
                          :controls="false"
                          :min="0"
                          :class="[scope.row.tipError?'red':'inputNum']"/>
                      </template>
                    </el-table-column>
                    <el-table-column align="center" width="30">
                      <template slot-scope="scope">
                        <span
                          v-if="scope.$index!==0"
                          class="el-icon-remove-outline cp"
                          style="font-size:18px"
                          @click="handleDelAdd(item,scope.row,scope.$index)"></span>
                      </template>
                    </el-table-column>
                  </el-table>
                  <el-button
                    icon="el-icon-circle-plus-outline"
                    style="width:100%;font-size:18px;margin-top: 5px;"
                    @click="handleAddList(item)"/>
                </div>
                <div v-if="checked&&statusType==1" class="d5 border" >
                  <el-input-number :controls="false" v-model="item.start_freight" style="width:60px" />
                </div>
                <div v-if="type!=='edit'" class="d4 border" >
                  <el-button v-if="index!==0" @click="handleDelBatch(item,index)">删除</el-button>
                </div>

              </div>
            </div>
            <span v-if="type!=='edit'" class="blue cp mg_10_0" style="display:inline-block" @click="addbasics()">添加目的地</span>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogBillVisible = false">取消</el-button>
          <el-button :loading="saveLoading" type="primary" @click="saveSubmit()">保存</el-button>
        </div>
      </el-dialog>
      <!-- 批量添加起步价 -->
      <el-dialog
        :visible.sync="dialogDifactorVisible"
        :close-on-click-modal="false"
        :append-to-body="true"
        title="批量设置起步价"
        width="500px">
        <el-form
          label-position="right"
          label-width="100px"
          class="difactor">
          <el-form-item label="起步价" prop="startingPriceInput">
            <el-input v-trim v-model="startingPriceInput" />
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogDifactorVisible = false">取消</el-button>
          <el-button :loading="saveLoading" type="primary" @click="saveDifactor()">保存</el-button>
        </div>
      </el-dialog>
      <!-- 添加目的地 -->
      <el-dialog :visible.sync="dialogProvinceVisible" :close-on-click-modal="false" :append-to-body="true" title="选择目的地" width="500px">
        <el-button type="primary" class="mg_10_0" @click="handleAllCheck">全选</el-button>
        <el-button type="primary" class="mg_10_0" @click="handleInverse">反选</el-button>
        <el-tree
          ref="roleTree"
          :highlight-current="true"
          :load="loadNode"
          :props="props"
          :expand-on-click-node="false"
          show-checkbox
          lazy
          node-key="region_id"
          @check-change="handleCheckChange"/>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogProvinceVisible = false">取消</el-button>
          <el-button :loading="desLoading" type="primary" @click="saveDestination()">保存</el-button>
        </div>
      </el-dialog>
    </div>
  </div>
</template>
<script>
// import { getWarehouseList, getLogisticList } from '@/api/repertory/utils'
import Api from '@/api/repertory/settlementParameter'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import { GetRegionList } from '@/api/common'
import { parseTime } from '@/utils/index'
import splitPane from 'vue-splitpane'
import { GetBaseDataByCodetype } from '@/api/common'
import Log from '@/components/Log'
export default {
  name: 'BasicRate',
  components: { Pagination, Contextmenu, splitPane, Log },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      startingPriceInput: '',
      dialogDifactorVisible: false,
      statusType: '', // 物流和快递
      logisticsType: [], // 物流类型
      checked: false,
      activeName: 'first',
      tableKey: 0,
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1
      },
      listLoading: true,
      activeTableRow: {},
      rateList: [],
      logisticList: [],
      warehouseList: [],
      settlementList: [], // 结算对象数组
      provinceList: [],
      cityList: [],
      type: 'create',
      saveLoading: false,
      showDetailWeight: false,
      weightLoading: true,
      weightList: [],
      dialogBillVisible: false,
      dialogProvinceVisible: false,
      formRules: {
        warehouse_no: [
          { required: true, message: '请选择始发仓库', trigger: 'change' }
        ],
        logistics_name: [
          { required: true, message: '请选择结算承运商', trigger: 'change' }
        ],
        time: [{ required: true, message: '请选择有效期', trigger: 'change' }],
        request_type: [{ required: true, message: '请选择结算对象', trigger: 'change' }],
        rule_name: [{ required: true, message: '请输入规则名称', trigger: 'blur' }]
      },
      desLoading: false,
      formdata: {
        warehouse_no: '',
        logistics_name: '',
        logistics_type: '',
        time: [],
        rule_name: '', // 规则名称
        request_type: '', // 结算对象
        list_basic_rate: [
          {
            list_destination: [],
            firstWeight: [{ config_type: 0, min_weight: undefined, max_weight: undefined, price: undefined }],
            addWeight: [{ config_type: 1, unit: 1, min_weight: undefined, max_weight: undefined, price: undefined }],
            start_freight: ''
          }
        ]
      },
      props: {
        label: 'region_name',
        isLeaf: 'leaf'
      },
      roleChecks: [],
      checkedList: [],
      childList: [],
      destinationIndex: undefined, // 当前行下标
      idList: [], // 存储省id列表
      destinationAll: [], // 所有目的地
      unitList: [
        { value: 1, name: '进1取整' },
        { value: 0.1, name: '进0.1取整' },
        { value: 0.5, name: '进0.5取整' }
      ],
      historyLoading: false,
      logList: [],
      logTotal: 0,
      historyQuery: {
        page_size: 20,
        page_no: 1,
        operation_name: 'oak_logistics_price_config_detail_tbl'
      },
      detailId: null,
      popUpLogistics: [], // 物流
      popUpExpress: [] // 快递
    }
  },
  created() {
    this.getInfo()
  },
  mounted() {
    this.obj = document.querySelector('.splitter-pane-resizer.horizontal')
    this.getList()
    this.dropDownData()
  },
  methods: {
    parseTime,
    // 批量设置起步价
    batchStartingPrice() {
      this.dialogDifactorVisible = true
    },
    saveDifactor() {
      const data = Object.assign([], this.formdata.list_basic_rate)
      this.$nextTick(() => {
        data.forEach((item, index) => {
          item.start_freight = this.startingPriceInput
          this.dialogDifactorVisible = false
        })
      })
      this.formdata.list_basic_rate = data
    },
    dropDownData() {
      Api.GetWareHouseInfo().then((response) => {
        if (response.data.res_status_code === '0') {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      Api.GetAllLogisticsInfo().then((response) => {
        if (response.data.res_status_code === '0') {
          this.logisticList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 弹窗
      Api.GetWLLogisticsInfo().then((response) => {
        if (response.data.res_status_code === '0') {
          this.popUpLogistics = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 弹窗
      Api.GetKDLogisticsInfo().then((response) => {
        if (response.data.res_status_code === '0') {
          this.popUpExpress = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      // 获取省份列表
      GetRegionList({ parent_id: '1' }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.provinceList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // logisticsType
      GetBaseDataByCodetype({ codetype: 'logistics_type' }).then(
        (response) => {
          if (response.data.res_status_code === '0') {
            this.logisticsType = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
      // 获取结算对象的下拉菜单
      GetBaseDataByCodetype({ codetype: 'settlement_object_value' }).then(
        (response) => {
          if (response.data.res_status_code === '0') {
            this.settlementList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    getList() {
      const listQuery = Object.assign({}, this.listQuery)
      if (listQuery.time && listQuery.time.length > 0) {
        listQuery.active_date_from = this.listQuery.time[0]
        listQuery.active_date_to = this.listQuery.time[1]
        delete listQuery.time
      } else {
        listQuery.active_date_from = ''
        listQuery.active_date_to = ''
      }
      this.showDetailWeight = false
      this.obj.style.display = 'none'
      this.listLoading = true
      Api.GetOakLogisticsPriceConfigList(listQuery).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.rateList = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 编辑
    getdetail(Id) {
      Api.GetOakLogisticsPriceConfigDetailList({ id: Id }).then((res) => {
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content
          this.statusType = list.logistics_type
          if (this.statusType === 1) {
            this.checked = true
          }

          list.time = []
          list.time[0] = list.active_date_from
          list.time[1] = list.active_date_to
          list.destination = list.province + list.city // 只显示一个目的地
          list.list_basic_rate.forEach((item) => {
            item.firstWeight = []
            item.addWeight = []
            item.list_logistics_price_detail.forEach((el) => {
              if (el.config_type == 0) {
                item.firstWeight.push(el)
              } else {
                item.addWeight.push(el)
              }
            })
          })

          this.formdata = Object.assign({}, list)
          this.dialogBillVisible = true
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 编辑详情
    handleEdit(row) {
      this.type = 'edit'
      this.getdetail(row.id)
    },
    getWeightdetail(row) {
      this.weightLoading = true
      Api.GetConfigWeightDetailList({ id: row.id }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.weightList = res.data.res_content
          console.log(this.weightList)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.weightLoading = false
      })
    },
    getHistory(historyQuery) {
      this.historyLoading = true
      Api.GetChildrenHistory(historyQuery).then((res) => {
        if (res.data.res_status_code === '0') {
          this.logList = res.data.res_content.data_list
          this.logTotal = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.historyLoading = false
      })
    },
    // 查看明细首续重、操作日志
    handleDetailWeight(row, column, event) {
      this.showDetailWeight = true
      this.obj.style.display = 'block'
      this.getWeightdetail(row)
      // this.historyQuery.key = row.id
      // this.getHistory(this.historyQuery)
      this.detailId = row.id
    },
    // 删除费率
    handleDelete(row) {
      row.deleted = 1
      this.$confirm('确认删除吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.saveRate(row)
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          })
        })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 新增
    handleAddBasic(e) {
      this.type = 'create'
      this.destinationAll = []
      this.formdata = {
        list_basic_rate: [
          {
            list_destination: [],
            firstWeight: [{ config_type: 0, min_weight: 0, max_weight: 1, price: undefined, tipError: false }],
            addWeight: [{ config_type: 1, unit: 1, max_weight: undefined, min_weight: undefined, price: undefined, tipError: false }
            ]
          }
        ]
      }
      this.$set(this.formdata, 'warehouse_no', '')
      this.$set(this.formdata, 'logistics_name', '')
      this.$set(this.formdata, 'settlement_object', '')
      this.$set(this.formdata, 'rule_name', '')
      this.$set(this.formdata, 'time', [])
      if (e == 'logistics') { // 物流
        this.$set(this.formdata, 'logistics_type', 1)
        this.statusType = 1
      } else if (e == 'express') { // 快递
        this.$set(this.formdata, 'logistics_type', 0)
        this.statusType = 0
      }
      this.dialogBillVisible = true
      this.$nextTick(() => {
        this.$refs.send.clearValidate()
      })
    },
    // 复制
    handleCopyBasic() {
      this.type = 'copyFlag'
      if (this.listQuery.request_type == 3) {
        // 如果结算对象为C店时，规则条件为必填
        if (!(this.listQuery.logistics_name && this.listQuery.warehouse_no && this.listQuery.request_type && this.listQuery.rule_name)) {
          return this.$message.error('请输入始发仓库或结算承运商或结算对象和规则条件')
        }
      } else {
        if (!(this.listQuery.logistics_name && this.listQuery.warehouse_no && this.listQuery.request_type)) {
          return this.$message.error('请输入始发仓库或结算承运商或结算对象')
        }
      }
      Api.GetOakLogisticsPriceConfigCopyList({
        logistics_name: this.listQuery.logistics_name,
        warehouse_no: this.listQuery.warehouse_no,
        request_type: this.listQuery.request_type,
        rule_name: this.listQuery.rule_name
      }).then((res) => {
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content
          list.time = []
          if (list.active_date_from === '0001-01-01T00:00:00' && list.active_date_to === '0001-01-01T00:00:00') {
            list.time = []
          } else {
            list.time[0] = list.active_date_from
            list.time[1] = list.active_date_to
          }
          if (list.list_basic_rate && list.list_basic_rate.length > 0) {
            list.list_basic_rate.forEach((item) => {
              item.firstWeight = []
              item.addWeight = []
              // 遍历所有目的地
              item.list_destination.forEach(el => {
                this.destinationAll.push(el.province + el.city)
              })
              // 首续重
              item.list_logistics_price_detail.forEach((el) => {
                if (el.config_type == 0) {
                  item.firstWeight.push(el)
                } else {
                  item.addWeight.push(el)
                }
              })
            })
            this.formdata = Object.assign({}, list)
            this.dialogBillVisible = true
            this.checked = true
            this.statusType = 1
            // this.type = 'copy'
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 添加目的地
    editDestination(row, index) {
      this.destination = row.list_destination || []
      this.destinationIndex = index
      this.dialogProvinceVisible = true
      this.$nextTick(() => {
        this.$refs.roleTree.setCheckedKeys([])
        this.roleChecks = []
        this.idList = []
      })
    },
    // 删除目的地
    handleDelDestination(row, index, childIndex) {
      row.splice(childIndex, 1)
    },
    // 选中事件
    handleCheckChange() {
      this.roleChecks = this.$refs.roleTree.getCheckedNodes()
    },
    // 全选
    handleAllCheck() {
      this.$refs.roleTree.setCheckedNodes(this.provinceList)
    },
    // 反选
    handleInverse() {
      const list = []
      this.roleChecks = []
      const checkedNodes = this.$refs.roleTree.getCheckedNodes()
      this.checkedList = []
      // 存储选中省份id
      checkedNodes.forEach(element => {
        if (element.parent_id == 1) {
          this.checkedList.push(element.region_id)
        }
      })
      // 遍历未选中Array
      this.provinceList.forEach(row => {
        if (this.checkedList.indexOf(row.region_id) < 0) {
          list.push(row)
        }
      })
      this.$refs.roleTree.setCheckedNodes(list)
      this.roleChecks = this.$refs.roleTree.getCheckedNodes()
    },
    // 展开市
    loadNode(node, resolve) {
      if (node.level === 0) {
        return resolve(this.provinceList)
      }
      if (node.level === 1) {
        GetRegionList({ parent_id: node.data.region_id }).then((res) => {
          if (res.data.res_status_code === '0') {
            this.cityList = res.data.res_content
            this.cityList.forEach((item) => {
              item.leaf = true
            })
            resolve(this.cityList)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
      if (node.level > 1) return resolve([])
    },
    // 保存目的地
    saveDestination() {
      if (this.roleChecks.length > 0) {
        let destinationList = []
        let list = []
        const idNew = []
        const newCityList = []
        const newProvince = []
        const provinces = this.filterProvince(this.roleChecks)
        const cityList = this.filterCity(this.roleChecks)
        destinationList = this.destination.concat(provinces, cityList)// 合并当前行已选中目的地
        // 去重当前行省和市
        destinationList.forEach((item, index) => {
          if (item.parent_id == 1) {
            idNew.push(item.region_id)
            newProvince.push({
              province: item.province,
              city: '',
              region_id: item.region_id,
              parent_id: item.parent_id
            })
          }
        })
        destinationList.forEach((item) => {
          if (item.parent_id !== 1 && idNew.indexOf(item.parent_id) < 0) {
            this.provinceList.forEach((el) => {
              if (item.parent_id == el.region_id) {
                newCityList.push({
                  province: el.region_name,
                  city: item.city,
                  parent_id: item.parent_id
                })
              }
            })
          }
        })
        list = newProvince.concat(newCityList)
        // 去重当前行相同省 保留相同省下的市
        list = list.filter((item, index, self) => index === self.findIndex(
          (t) => t.province === item.province && t.city === item.city)
        )
        // 存储去重的当前行目的地
        this.formdata.list_basic_rate.forEach((item, index) => {
          if (index == this.destinationIndex) {
            list.forEach(element => {
              if (this.destinationAll.indexOf(element.province + element.city) < 0) {
                this.destinationAll.push(element.province + element.city)
                item.list_destination.push(element)
              }
            })
          }
        })
        this.dialogProvinceVisible = false
      } else {
        this.$message({
          type: 'error',
          message: '请选择要保存的目的地'
        })
      }
    },
    // 保存省列表
    filterProvince(arr) {
      const provinces = []
      arr.forEach((item, index) => {
        if (item.parent_id == 1) {
          this.idList.push(item.region_id)
          provinces.push({
            province: item.region_name,
            city: '',
            region_id: item.region_id,
            parent_id: item.parent_id
          })
        }
      })
      return provinces
    },
    // 保存不相同省的市
    filterCity(arr) {
      const cityList = []
      arr.forEach((item) => {
        if (item.parent_id !== 1 && this.idList.indexOf(item.parent_id) < 0) {
          this.provinceList.forEach((el) => {
            if (item.parent_id == el.region_id) {
              cityList.push({
                province: el.region_name,
                city: item.region_name,
                parent_id: item.parent_id
              })
            }
          })
        }
      })
      return cityList
    },
    // 添加费率
    addbasics() {
      this.formdata.list_basic_rate.push({
        list_destination: [],
        firstWeight: [
          {
            config_type: 0,
            min_weight: 0,
            max_weight: 1,
            price: undefined,
            tipError: false
          }
        ],
        addWeight: [
          {
            config_type: 1,
            unit: 1,
            max_weight: undefined,
            min_weight: undefined,
            price: undefined,
            tipError: false
          }
        ]

      })
    },
    // 删除费率
    handleDelBatch(item, index) {
      this.formdata.list_basic_rate.splice(index, 1)
    },
    // 添加首重
    handlefirstList(item, row, index) {
      item.firstWeight.push({
        config_type: 0,
        min_weight: undefined,
        max_weight: undefined,
        price: undefined,
        tipError: false
      })
    },
    // 删除首重
    handleDelfirst(item, row, index) {
      item.firstWeight.splice(index, 1)
    },
    // 添加续重
    handleAddList(item, row, index) {
      item.addWeight.push({
        config_type: 1,
        unit: 1,
        max_weight: undefined,
        min_weight: undefined,
        price: undefined,
        tipError: false
      })
    },
    // 删除续重
    handleDelAdd(item, row, index) {
      item.addWeight.splice(index, 1)
    },
    // 保存
    saveSubmit() {
      this.$refs['send'].validate((valid) => {
        if (valid) {
          const formdata = JSON.parse(JSON.stringify(this.formdata))
          let flag = true
          if (formdata.time && formdata.time.length > 0) {
            formdata.active_date_from = formdata.time[0]
            formdata.active_date_to = formdata.time[1]
          } else {
            formdata.active_date_from = ''
            formdata.active_date_to = ''
          }
          delete formdata.time
          formdata.list_basic_rate.forEach((item, i) => {
            item.firstWeight.forEach((a) => {
              if (
                a.min_weight == undefined ||
                a.max_weight == undefined ||
                a.price == undefined
              ) {
                flag = false
              }
            })
            item.addWeight.forEach((b, j) => {
              if (
                b.min_weight == undefined ||
                b.max_weight == undefined ||
                b.price == undefined ||
                b.unit == undefined
              ) {
                flag = false
              }
            })
            item.list_logistics_price_detail = item.addWeight.concat(
              item.firstWeight
            )
            if (this.type == 'create') {
              if (item.list_destination && item.list_destination.length > 0) {
                item.list_destination.forEach((el) => {
                  delete el.region_id
                  delete el.parent_id
                })
                delete item.addWeight
                delete item.firstWeight
              } else {
                flag = false
                return this.$message({
                  type: 'error',
                  message: '请选择目的地'
                })
              }
            }
          })
          if (flag) {
            this.saveRate(formdata)
          } else {
            return this.$message({
              type: 'error',
              message: '请完善费率信息'
            })
          }
        }
      })
    },
    // 保存 删除费率
    saveRate(formdata) {
      this.saveLoading = true
      Api.SaveOakLogisticsPriceConfig(formdata).then((res) => {
        this.saveLoading = false
        if (res.data.res_status_code === '0') {
          if (formdata.deleted == 1) {
            this.$message({
              type: 'success',
              message: '删除成功！'
            })
          } else {
            this.$message({
              type: 'success',
              message: '保存成功！'
            })
            this.dialogBillVisible = false
          }
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.handleDetailWeight(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>
<style lang="scss" scoped>
.tab-main {
  height: calc(100vh - 94px);
  width: 100%;
  position: relative;
  overflow: hidden;
  margin: 0 !important;
}
.app-tab-container {
  padding: 0;
  position: absolute;
  height: 100%;
  width: 100%;
}
/deep/.rateDetail .el-input-group__append {
  padding: 0 5px;
}
/deep/ .rateDetail th,
/deep/.rateDetail td {
  border: 0;
}
.tableTitle,
.content {
  display: flex;
}
.detail {
  flex: 1;
}
.d2,
.d3 {
  flex: 3;
  text-align: center;
}
.d4 {
  width: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
}
// .d5 {
//   width: 100px;
//   display: flex;
//   justify-content: center;
//   align-items: center;
// }
/deep/.tableStyle {
  height: 500px;
  overflow: auto;
  border: 1px solid #e0e0e0;
  .cell {
    padding: 0;
  }
}
.tableTitle .bold,
.content .border {
  border-bottom: 1px solid #e0e0e0;
  border-right: 1px solid #e0e0e0;
  padding: 10px;
}
.tableTitle .bold {
  background-color: #dcdfe6;
}
.destination {
  background: #f5f5f5;
  display: inline-block;
  height: 16px;
  line-height: 16px;
  margin: 5px 0 5px 5px;
}
/deep/.red,
/deep/.inputNum {
  width: 80px;
  .el-input__inner {
    text-align: left;
  }
}
/deep/.red .el-input__inner {
  border: 1px solid #ff3333;
}
/deep/ .flex_form{
  display: flex;

}
.row_flex{
  display: flex;
  justify-content:space-evenly;

}
.row_flex span{
  flex: 1;
}
</style>
