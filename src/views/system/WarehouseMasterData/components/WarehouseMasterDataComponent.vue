<template>
  <!-- 仓库主数据组件 -->
  <el-form
    ref="ruleForm"
    :model="formData"
    :rules="rules"
    :disabled="operation_type === 'view' && type === '2'"
    label-width="140px"
  >
    <el-row>
      <el-col><div class="colord9 pad_bottom10">#基础信息</div></el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="8" v-if="hasPermission('warehouse_use')">
        <el-form-item
          :class="calssCom('warehouse_use')"
          label="仓库用途"
          prop="warehouse_use"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('warehouse_use')"
            @mouseleave="mouseleaveType('warehouse_use')"
          >
            <div v-if="showFn('warehouse_use')" class="tips">
              {{ changeObj["warehouse_use"] }}
            </div>
            <el-select
              v-model="formData.warehouse_use"
              :disabled="+type !== 1 ||isFieldDisabled('warehouse_use')"
              placeholder="请选择仓库用途"
              @change="GetStatusDataIntHandle"
            >
              <el-option
                v-for="item in baseInfo.warehouse_use"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8" v-if="hasPermission('warehouse_name')">
        <el-form-item
          :class="calssCom('warehouse_name')"
          label="仓库名称"
          prop="warehouse_name"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('warehouse_name')"
            @mouseleave="mouseleaveType('warehouse_name')"
          >
            <div v-if="showFn('warehouse_name')" class="tips">
              {{ changeObj["warehouse_name"] }}
            </div>
            <el-input
              v-trim
              :disabled="isFieldDisabled('warehouse_name') ||+formData.status === 40"
              v-model="formData.warehouse_name"
              placeholder="请输入仓库名称"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8" v-if="hasPermission('warehouse_no')">
        <el-form-item
          :class="calssCom('warehouse_no')"
          label="仓库编码"
          prop="warehouse_no"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('warehouse_no')"
            @mouseleave="mouseleaveType('warehouse_no')"
          >
            <div v-if="showFn('warehouse_no')" class="tips">
              {{ changeObj["warehouse_no"] }}
            </div>
            <el-input
              v-model="formData.warehouse_no"
              disabled
              placeholder="请输入仓库编码"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8" v-if="hasPermission('contact')">
        <el-form-item
          :class="calssCom('contact')"
          :rules="{
            required: contactRequired,
            message: '请输入',
            trigger: ['blur'],
          }"
          label="联系人员"
          prop="contact"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('contact')"
            @mouseleave="mouseleaveType('contact')"
          >
            <div v-if="showFn('contact')" class="tips">
              {{ changeObj["contact"] }}
            </div>
            <el-input
              v-trim
              :disabled="isFieldDisabled('contact')"
              v-model="formData.contact"
              placeholder="请输入联系人"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>

      <el-col :span="8" v-if="hasPermission('mobile')">
        <el-form-item
          :class="calssCom('mobile')"
          :rules="{
            required: contactRequired,
            message: '请输入',
            trigger: ['blur'],
          }"
          label="联系号码"
          prop="mobile"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('mobile')"
            @mouseleave="mouseleaveType('mobile')"
          >
            <div v-if="showFn('mobile')" class="tips">
              {{ changeObj["mobile"] }}
            </div>
            <el-input
              v-trim
              :disabled="isFieldDisabled('mobile')"
              v-model="formData.mobile"
              placeholder="请输入联系号码"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8" v-if="hasPermission('address')" >
        <el-form-item
          :class="calssCom('address')"
          :rules="{
            required: contactRequired,
            message: '请输入',
            trigger: ['blur'],
          }"
          label="地址信息"
          prop="address"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('address')"
            @mouseleave="mouseleaveType('address')"
          >
            <div v-if="showFn('address')" class="tips">
              {{ changeObj["address"] }}
            </div>
            <el-input
              v-trim
              :disabled="isFieldDisabled('address')"
              v-model="formData.address"
              placeholder="请输入地址信息"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8" v-if="hasPermission('bond_flag')">
        <el-form-item :class="calssCom('bond_flag')" prop="bond_flag">
          <template slot="label">
            <span>是否保税仓</span>
            <el-tooltip
              content="是否保税区（保税区需要计算跨境综合税费)"
              placement="top"
            >
              <i class="el-icon-info"></i>
            </el-tooltip>
          </template>
          <div
            class="max-width"
            @mouseenter="mouseoverType('bond_flag')"
            @mouseleave="mouseleaveType('bond_flag')"
          >
            <div v-if="showFn('bond_flag')" class="tips">
              {{ changeObj["bond_flag"] }}
            </div>

            <el-select
              :disabled="isFieldDisabled('bond_flag')"
              v-model="formData.bond_flag"
              clearable
              filterable
              placeholder="请选择是否保税仓"
            >
              <el-option
                v-for="item in baseInfo.common_bool"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8" v-if="hasPermission('status')">
        <el-form-item
          :class="calssCom('status')"
          label="数据状态"
          prop="status"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('status')"
            @mouseleave="mouseleaveType('status')"
          >
            <div v-if="showFn('status')" class="tips">
              {{ changeObj["status"] }}
            </div>
            <el-select
              v-model="formData.status"
              disabled
              placeholder="请选择数据状态"
            >
              <el-option
                v-for="item in baseInfo.BasicDataStatus"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="24"  v-if="hasPermission('remark')">
        <el-form-item
          :class="calssCom('remark')"
          label="用途说明"
          prop="remark"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('remark')"
            @mouseleave="mouseleaveType('remark')"
          >
            <div v-if="showFn('remark')" class="tips">
              {{ changeObj["remark"] }}
            </div>
            <el-input
              v-trim
              :disabled="isFieldDisabled('remark')"
              v-model="formData.remark"
              :rows="3"
              placeholder="请输入用途说明"
              clearable
              filterable
              type="textarea"
            />
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col><div class="colord9 pad_bottom10">#配置信息</div></el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="8" v-if="hasPermission('is_share_inventory')">
        <el-form-item
          :class="calssCom('is_share_inventory')"
          label="一盘货标识"
          prop="is_share_inventory"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('is_share_inventory')"
            @mouseleave="mouseleaveType('is_share_inventory')"
          >
            <div v-if="showFn('is_share_inventory')" class="tips">
              {{ changeObj["is_share_inventory"] }}
            </div>
            <el-select
              :disabled="+type !== 1 || isFieldDisabled('is_share_inventory')"
              v-model="formData.is_share_inventory"
              placeholder="请选择一盘货标识"
              @change="handleInventoryChange"
            >
              <el-option
                v-for="item in baseInfo.common_bool"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8" v-if="hasPermission('warehouse_category')">
        <el-form-item
          :class="calssCom('warehouse_category')"
          label="仓库类型"
          prop="warehouse_category"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('warehouse_category')"
            @mouseleave="mouseleaveType('warehouse_category')"
          >
            <div v-if="showFn('warehouse_category')" class="tips">
              {{ changeObj["warehouse_category"] }}
            </div>
            <el-select
              v-model="formData.warehouse_category"
              :disabled="isWarehouseDisabled || +formData.status === 40 || isFieldDisabled('warehouse_category')"
              placeholder="请选择仓库类型"
            >
              <el-option
                v-for="item in baseInfo.warehouse_category"
                :key="item.value"
                :label="item.name"
                :disabled="item.value === 2"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8" v-if="hasPermission('company_code')">
        <!-- 当「一盘货标识=是」且「仓库类型=实体仓」时，不显示 -->
        <el-form-item
          v-if="showCompanyCode"
          :class="calssCom('company_code')"
          label="公司主体"
          prop="company_code"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('company_code')"
            @mouseleave="mouseleaveType('company_code')"
          >
            <div v-if="showFn('company_code')" class="tips">
              {{ changeObj["company_code"] }}
            </div>
            <el-select
              v-model="formData.company_code"
              :disabled="+formData.status === 40 || isFieldDisabled('company_code')"
              clearable
              filterable
              placeholder="请选择公司主体"
            >
              <el-option
                v-for="item in companyCodeList"
                :key="item.code"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>

      <el-col v-if="showBigWarehouse && hasPermission('big_warehouse_name')" :span="8">
        <el-form-item
          :class="calssCom('big_warehouse_name')"
          label="关联大仓"
          prop="big_warehouse_name"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('big_warehouse_name')"
            @mouseleave="mouseleaveType('big_warehouse_name')"
          >
            <div v-if="showFn('big_warehouse_name')" class="tips">
              {{ changeObj["big_warehouse_name"] }}
            </div>
            <el-input
              v-trim
              :disabled="isFieldDisabled('big_warehouse_name')"
              v-model="formData.big_warehouse_name"
              placeholder="请输入WMS仓库编码"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>

      <el-col :span="8" v-if="hasPermission('outsource_provider')">
        <!-- 当「仓库用途=生产加工仓」时，显示且必填 -->
        <el-form-item
          v-if="showOutsourceProvider"
          :class="calssCom('outsource_provider')"
          label="委外供应商"
          prop="outsource_provider"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('outsource_provider')"
            @mouseleave="mouseleaveType('outsource_provider')"
          >
            <div v-if="showFn('outsource_provider')" class="tips">
              {{ changeObj["outsource_provider"] }}
            </div>
            <el-select
              :disabled="
                isFieldDisabled('outsource_provider') ||
                +formData.status === 40
              "
              v-model="formData.outsource_provider"
              :remote-method="remoteSupplierSearch"
              filterable
              remote
              clearable
              placeholder="请选择委外供应商"
            >
              <el-option
                v-for="item in outsourcedSuppliers"
                :key="item.id"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8" v-if="hasPermission('wms_type')">
        <!-- 当「仓库用途=零售贸易仓」时，显示但选填 -->
        <el-form-item
          v-if="showWmsType"
          :class="calssCom('wms_type')"
          label="WMS类型"
          prop="wms_type"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('wms_type')"
            @mouseleave="mouseleaveType('wms_type')"
          >
            <div v-if="showFn('wms_type')" class="tips">
              {{ changeObj["wms_type"] }}
            </div>
            <el-select
              :disabled="isFieldDisabled('wms_type')"
              v-model="formData.wms_type"
              clearable
              placeholder="请选择WMS类型"
            >
              <el-option
                v-for="item in baseInfo.warehouse_wms_type"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>

      <el-col :span="8" v-if="hasPermission('wms_warehouse_code')">
        <!-- 当「仓库用途=零售贸易仓」时，显示但选填 -->
        <el-form-item
          v-if="showWMSWarehouseCode"
          :class="calssCom('wms_warehouse_code')"
          label="WMS仓库编码"
          prop="wms_warehouse_code"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('wms_warehouse_code')"
            @mouseleave="mouseleaveType('wms_warehouse_code')"
          >
            <div v-if="showFn('wms_warehouse_code')" class="tips">
              {{ changeObj["wms_warehouse_code"] }}
            </div>
            <el-input
              v-trim
              :disabled="isFieldDisabled('wms_warehouse_code')"
              v-model="formData.wms_warehouse_code"
              placeholder="请输入WMS仓库编码"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>

      <el-col :span="8" v-if="hasPermission('warehouse_type')">
        <!-- 当「仓库用途=零售贸易仓」时，显示但选填 -->
        <el-form-item
          v-if="showWarehouseType"
          :class="calssCom('warehouse_type')"
          label="仓储平台"
          prop="warehouse_type"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('warehouse_type')"
            @mouseleave="mouseleaveType('warehouse_type')"
          >
            <div v-if="showFn('warehouse_type')" class="tips">
              {{ changeObj["warehouse_type"] }}
            </div>
            <el-select v-model="formData.warehouse_type" placeholder="请选择仓储平台" :disabled="isFieldDisabled('warehouse_type')">
              <el-option
                v-for="item in baseInfo.warehouse_type"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8" v-if="hasPermission('warehouse_keeper')">
        <!-- 当「仓库用途=零售贸易仓」时,显示但选填 -->
        <el-form-item
          v-if="showWmsType"
          :class="calssCom('warehouse_keeper')"
          label="仓库运营公司"
          prop="warehouse_keeper"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('warehouse_keeper')"
            @mouseleave="mouseleaveType('warehouse_keeper')"
          >
            <div v-if="showFn('warehouse_keeper')" class="tips">
              {{ changeObj["warehouse_keeper"] }}
            </div>
            <el-input
              v-trim
              :disabled="isFieldDisabled('warehouse_keeper')"
              v-model="formData.warehouse_keeper"
              placeholder="请输入仓库运营公司"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8" v-if="hasPermission('client_id')">
        <!-- 当「仓库用途=零售贸易仓」时,显示但选填 -->
        <el-form-item
          v-if="showWmsType"
          :class="calssCom('client_id')"
          label="是否自有WMS"
          prop="client_id"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('client_id')"
            @mouseleave="mouseleaveType('client_id')"
          >
            <div v-if="showFn('client_id')" class="tips">
              {{ changeObj["client_id"] }}
            </div>
            <el-select
              :disabled="isFieldDisabled('client_id')"
              v-model="formData.client_id"
              filterable
              clearable
              placeholder="请选择是否自有WMS"
            >
              <el-option
                v-for="item in baseInfo.common_bool"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8" v-if="hasPermission('is_print_label')">
        <!-- 当「仓库用途=零售贸易仓」时，显示但选填 -->
        <el-form-item
          v-if="showIsPrintLabel"
          :class="calssCom('is_print_label')"
          label="是否打标"
          prop="is_print_label"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('is_print_label')"
            @mouseleave="mouseleaveType('is_print_label')"
          >
            <div v-if="showFn('is_print_label')" class="tips">
              {{ changeObj["is_print_label"] }}
            </div>
            <el-select v-model="formData.is_print_label" placeholder="请选择是否打标" :disabled="isFieldDisabled('is_print_label')">
              <el-option
                v-for="item in baseInfo.common_bool"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col
        :span="8"
        v-if="showOutsourceProvider && +formData.is_share_inventory === 0 && hasPermission('is_enable_stock_status')"
      >
        <el-form-item
          :class="calssCom('is_enable_stock_status')"
          label="开启库存状态"
          prop="is_enable_stock_status"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('is_enable_stock_status')"
            @mouseleave="mouseleaveType('is_enable_stock_status')"
          >
            <div v-if="showFn('is_enable_stock_status')" class="tips">
              {{ changeObj["is_enable_stock_status"] }}
            </div>
            <el-select
              :disabled="+type !== 1 || isFieldDisabled('is_enable_stock_status')"
              v-model="formData.is_enable_stock_status"
              placeholder="请选择开启库存状态"
              @change="handleOpenInventoryChange"
            >
              <el-option
                v-for="item in baseInfo.common_bool"
                :key="+item.value"
                :label="item.name"
                :value="+item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8" v-if="hasPermission('is_wire_side')">
        <!-- 当「仓库用途=生产加工仓」时，显示且必填 -->
        <el-form-item
          v-if="showIsWireSide"
          :class="calssCom('is_wire_side')"
          label="是否为线边仓"
          prop="is_wire_side"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('is_wire_side')"
            @mouseleave="mouseleaveType('is_wire_side')"
          >
            <div v-if="showFn('is_wire_side')" class="tips">
              {{ changeObj["is_wire_side"] }}
            </div>
            <el-select
              v-model="formData.is_wire_side"
              placeholder="请选择是否为线边仓"
              :disabled="isFieldDisabled('is_wire_side')"
            >
              <el-option
                v-for="item in baseInfo.common_bool"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>

      <el-col :span="8" v-if="hasPermission('is_stock')">
        <el-form-item
          :class="calssCom('is_stock')"
          label="是否计入可用库存"
          prop="is_stock"
          :rules="
            showOutsourceProvider && +formData.is_share_inventory === 0
              ? rules.is_stock
              : []
          "
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('is_stock')"
            @mouseleave="mouseleaveType('is_stock')"
          >
            <div v-if="showFn('is_stock')" class="tips">
              {{ changeObj["is_stock"] }}
            </div>
            <el-select
              v-model="formData.is_stock"
              placeholder="请选择是否计入可用库存"
              @change="handleIsStockChange"
              :disabled="isFieldDisabled('is_stock')"
            >
              <el-option
                v-for="item in baseInfo.common_bool"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>

      <el-col :span="8" v-if="hasPermission('is_cost')">
        <el-form-item
          :class="calssCom('is_cost')"
          label="是否计入成本"
          prop="is_cost"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('is_cost')"
            @mouseleave="mouseleaveType('is_cost')"
          >
            <div v-if="showFn('is_cost')" class="tips">
              {{ changeObj["is_cost"] }}
            </div>
            <el-select v-model="formData.is_cost" placeholder="请选择是否计入成本" :disabled="isFieldDisabled('is_cost')">
              <el-option
                v-for="item in baseInfo.common_bool"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <!--关联逻辑仓  -->
    <el-row v-show="showCommonDetailTable" v-if="hasPermission('xn_list')">
      <el-row>
        <el-col :span="20"
          ><div class="colord9 pad_bottom10">#关联逻辑仓</div></el-col
        >
        <el-col
          v-if="operation_type !== 'view'"
          :span="4"
          class="text-right"
          style="color: #13c39f"
        >
          <a class="pr-5" @click="addRow">新增</a>
          <a disabled @click="handleRemove">删除</a>
        </el-col>
      </el-row>
      <el-row>
        <el-col>
          <el-form-item label-width="0">
            <CommonTable
              ref="table"
              :total="0"
              :selection="true"
              :select-init="selectInit"
              :list="formData.xn_list"
              :field-conf-method="detail_function_method"
              header-cell-class-name="headerstyle2"
              class="tableStyle3"
              cell-class-name="inputCell"
              @handleSelectionChangeAll="getSelectionData"
              @getSelectionData="getSelectionData"
            >
              <!-- 公司主体 -->
              <template slot="code" slot-scope="slotProps">
                <el-form-item
                  :prop="`xn_list.` + slotProps.index + '.code'"
                  :rules="
                    slotProps.row.warehouse_no === 'YRK_199'
                      ? []
                      : [{ required: true, trigger: ['blur', 'change'] }]
                  "
                  :show-message="false"
                  :label-width="'0'"
                >
                  <el-select
                    v-model="slotProps.row.code"
                    :disabled="slotProps.row.id ? true : false"
                    filterable
                    clearable
                    placeholder="请选择"
                    class="w100"
                  >
                    <el-option
                      v-for="item in companyCodeList"
                      :key="item.code"
                      :label="item.name"
                      :value="item.code"
                      :disabled="isDisabled(item.code)"
                    />
                  </el-select>
                </el-form-item>
              </template>
            </CommonTable>
          </el-form-item>
        </el-col>
      </el-row>
    </el-row>
    <!-- 关联状态仓  -->
    <el-row v-show="showStatusCommonDetailTable" v-if="hasPermission('status_list')">
      <el-row>
        <el-col :span="20"
          ><div class="colord9 pad_bottom10">#关联状态仓</div></el-col
        >
        <el-col
          v-if="operation_type !== 'view'"
          :span="4"
          class="text-right"
          style="color: #13c39f"
        >
          <a class="pr-5" @click="addStatusRow">新增</a>
          <a disabled @click="handleStatusRemove">删除</a>
        </el-col>
      </el-row>
      <el-row>
        <el-col>
          <el-form-item label-width="0">
            <CommonTable
              ref="table"
              :total="0"
              :selection="true"
              :select-init="selectStatusInit"
              :list="formData.status_list"
              :field-conf-method="'GetAssociatedStatusWarehouse'"
              header-cell-class-name="headerstyle2"
              class="tableStyle3"
              cell-class-name="inputCell"
              @handleSelectionChangeAll="getStatusSelectionData"
              @getSelectionData="getStatusSelectionData"
            >
              <!-- 库存状态插槽处理 -->
              <template slot="name" slot-scope="slotProps">
                <el-form-item
                  :prop="`status_list.` + slotProps.index + '.code'"
                  :rules="[{ required: true, trigger: ['blur', 'change'] }]"
                  :show-message="false"
                  :label-width="'0'"
                >
                  <el-select
                    v-model="slotProps.row.code"
                    filterable
                    clearable
                    :disabled="Boolean(slotProps.row.warehouse_no)"
                    placeholder="请选择"
                    class="filter-item w100"
                    @change="changeStatus(slotProps.row)"
                  >
                    <el-option
                      v-for="item in stausList"
                      :key="item.status_no"
                      :label="item.name"
                      :value="item.status_no"
                      :disabled="isStatusDisabled(item.code)"
                    />
                  </el-select>
                </el-form-item>
              </template>
            </CommonTable>
          </el-form-item>
        </el-col>
      </el-row>
    </el-row>
  </el-form>
</template>
<script>
import "@/styles/baseData/index.scss";
import {
  mouseoverType,
  mouseleaveType,
  filterObjKeys,
  getMasterBaseData,
  getChangeApplyCurrentFiled,
  getLockInfo,
} from "@/components/CommonMasterData/goodsFile.js";
import { GetMerchantList } from "@/api/stockcontrol";
import Api from "@/api/shareInventory/virtualWarehouseManagement";
import {
  GetJjGroupCompany, // 缙嘉内部集团的下拉数据源
} from "@/api/distributionStatement/distributionStatementTableList";
import {GetFieldPermissions} from '@/api/product';
import CommonTable from "@/components/CommonTable";
import { GetBaseDataInt } from "@/api/common";
import { debounce } from "lodash";
import commonMixin from "@/utils/mixins/commonMixin.js";
import goodsFileMixin from '@/utils/mixins/goodsFileMixin'
import { deepClone } from "@/utils/index";

export default {
  name: "CmtMaterialDetail",
  components: {
    CommonTable,
  },
  mixins: [commonMixin, goodsFileMixin],
  props: {
    type: {
      type: [String, Number],
      default: "",
    },
    operation_type: {
      type: [String],
      default: "",
    },
    applyId: {
      type: [String, Number],
      default: "",
    },
  },
  data() {
    return {
      redList: [], // 红色标识
      changeObj: {},
      changeObjRed: {},
      changeObjYellow: {},
      baseInfo: {},
      detail_function_method: "WarehouseListDetaillist",
      total: 0,
      listLoading: false,
      formData: {
        xn_list: [],
        status_list: [],
        bond_flag: 0,
        status: 20,
        is_stock: 1,
        is_cost: 1,
      },
      visible: {}, // 用于存储哪些字段应当显示
      supplyWarehouse: [],
      outsourcedSuppliers: [],
      companyCodeList: [],
      // isWarehouseDisabled: false,
      multipleData: [],
      multipleStatusData: [],
      selectedCodes: [], // 存储已选的代码
      selectedStatusCodes: [], // 存储已选的状态代码
      rules:{},
      rulesConfig: {
        warehouse_name: [
          { required: true, message: "请输入仓库名称", trigger: "blur" },
        ],
        is_push_to_nc: [
          { required: true, message: "是否分发NC", trigger: "change" },
        ],
        is_share_inventory: [
          { required: true, message: "请选择一盘货标识", trigger: "change" },
        ],
        bond_flag: [
          { required: true, message: "请选择是否保税仓", trigger: "change" },
        ],
        warehouse_category: [
          { required: true, message: "请选择仓库类型", trigger: "change" },
        ],
        is_wire_side: [
          { required: true, message: "请选择是否线边仓", trigger: "change" },
        ],
        company_code: [
          { required: true, message: "请选择公司主体", trigger: "change" },
        ],
        outsource_provider: [
          { required: true, message: "请选择委外供应商", trigger: "change" },
        ],
        big_warehouse_no: [
          { required: true, message: "请选择大仓编码", trigger: "change" },
        ],
        is_enable_stock_status: [
          { required: true, message: "请选择开启库存状态", trigger: "change" },
        ],
        is_stock: [
          {
            required: true,
            message: "请选择是否计入可用库存",
            trigger: "change",
          },
        ],
      },
      arrTransferInt: [
        "bond_flag",
        "is_push_to_nc",
        "status",
        "wms_type",
        "outsource_provider",
        "is_cost",
        "is_stock",
        "warehouse_type",
        "is_print_label",
        'client_id'
      ],
      stausList: [],
    };
  },
  computed: {
    calssCom() {
      return function (key) {
        const class1 = this.redList.includes(key) ? "red" : "";
        const class2 =
          this.operation_type !== "view" &&
          Object.keys(this.changeObj).includes(key)
            ? "yellow"
            : "";
        return [class1, class2];
      };
    },

    // 当 当「一盘货标识=是」且「仓库类型=实体仓」时，不显示
    showCompanyCode() {
      return !(
        +this.formData.is_share_inventory === 1 &&
        +this.formData.warehouse_category === 1
      );
    },

    // 当 当「一盘货标识=是」 禁用
    isWarehouseDisabled() {
      return +this.formData.is_share_inventory === 1;
    },

    // 当「仓库用途=生产加工仓」时，显示且必填
    showOutsourceProvider() {
      return +this.formData.warehouse_use === 2;
    },

    // 当「仓库用途=零售贸易仓」时，显示但选填
    showWmsType() {
      return +this.formData.warehouse_use === 1;
    },

    // 当「仓库用途=零售贸易仓」时，显示但选填
    showWarehouseType() {
      return +this.formData.warehouse_use === 1;
    },

    // 当「仓库用途=零售贸易仓」时，显示但选填
    showIsPrintLabel() {
      return +this.formData.warehouse_use === 1;
    },

    // 当「仓库用途=零售贸易仓」时，显示但选填
    showWMSWarehouseCode() {
      return +this.formData.warehouse_use === 1;
    },

    // 当「仓库用途=生产加工仓」时，显示且必填
    showIsWireSide() {
      return +this.formData.warehouse_use === 2;
    },

    // 当「一盘货标识=是」且「仓库类型=实体仓」时，不显示
    showCommonDetailTable() {
      return (
        +this.formData.is_share_inventory === 1 &&
        +this.formData.warehouse_category === 1
      );
    },

    // 当仓库类型是逻辑仓的时候，显示关联大仓
    showBigWarehouse() {
      return (
        +this.formData.warehouse_category === 2 &&
        this.operation_type === "view"
      );
    },

    //  当「仓库用途=零售贸易仓 | 生产加工仓」时，必填
    contactRequired() {
      return (
        +this.formData.warehouse_use === 1 || +this.formData.warehouse_use === 2
      );
    },

    // 当「是否开启库存状态 = 是」时，显示
    showStatusCommonDetailTable() {
      return (
        +this.formData.is_enable_stock_status === 1 &&
        this.formData.status_list.length > 0
      );
    },
  },

  watch: {
    operation_type: {
      handler: function (newVal, oldVal) {
        if (newVal === "view" && this.type === "2") {
          this.changeObj = this.changeObjRed;
        }
        if (newVal === "edit") {
          this.changeObj = this.filterObjKeys(
            this.changeObjYellow,
            this.redList
          );
        }
      },
      immediate: true,
      deep: true,
    },

    "formData.is_share_inventory": function (newVal) {
      if (newVal === 0) {
        this.$set(this.formData, "is_zt_virtual", 0);
      }
    },

    // 隐藏公司主体的时候，清空之前选中的公司主体
    showCompanyCode(newValue) {
      if (!newValue) {
        this.$set(this.formData, "company_code", "");
      }
    },

    // 隐藏委外供应商的时候，清空之前选中的委外供应商
    showOutsourceProvider(newValue) {
      if (!newValue) {
        this.$set(this.formData, "outsource_provider", "");
      }
    },

    // 隐藏WMS类型的时候，清空之前选中的WMS值
    showWmsType(newValue) {
      if (!newValue) {
        this.$set(this.formData, "wms_type", "");
      }
    },

    // 隐藏WMS类型的时候，清空之前选中的仓储平台
    showWarehouseType(newValue) {
      if (!newValue) {
        this.$set(this.formData, "warehouse_type", "");
      }
    },

    // 隐藏WMS类型的时候，清空之前选中的是否打标
    showIsPrintLabel(newValue) {
      if (!newValue) {
        this.$set(this.formData, "is_print_label", 0);
      } else {
        this.$set(this.formData, "is_print_label", 1);
      }
    },

    // 隐藏WMS仓库编码的时候，清空之前填写的 wms 仓库编码
    showWMSWarehouseCode(newValue) {
      if (!newValue) {
        this.$set(this.formData, "wms_warehouse_code", "");
      }
    },

    // 隐藏WMS是否为线边仓的时候，清空之前填写的 是否为线边仓的标识
    showIsWireSide(newValue) {
      if (!newValue) {
        this.$set(this.formData, "is_wire_side", "");
      }
    },

    // 隐藏WMS是否为线边仓的时候，清空之前填写的 是否为线边仓的标识
    showCommonDetailTable(newValue) {
      if (!newValue) {
        this.$set(this.formData, "xn_list", []);
      }
    },

    // 当xn_list改变时，更新已选代码列表
    "formData.xn_list": {
      deep: true,
      handler() {
        this.updateSelectedCodes();
      },
    },

    // 当status_list改变时，更新已选代码列表
    "formData.status_list": {
      deep: true,
      handler() {
        this.selectedStatusCodes =
          this.formData.status_list &&
          this.formData.status_list.map((x) => x.code);
      },
    },
  },

  created() {
    // 新增获取用户权限
    if (+this.type === 1) {
      this.getAddFeldPermission()
    }
    this.initInfo();
  },
  /**
   * 该组件使用以下混入:
   *
   * 混入方法:
   * commonMixin:
   * - GetPageTurnList() 获取title数据
   *
   * 请不要删除或覆盖这些方法和数据，它们是混入提供的核心功能。
   */
  /**
     * 该组件使用以下混入:
     *
     * 混入方法:
     *
     * goodsFileMixin:
     * - getFeldPermission()  获取用户字段权限
     * - hasPermission()  根据权限判断是否展示当前字段
     * - isFieldDisabled()  根据权限判断是否禁用当前字段
     * - filterHideFormdata()  过滤已隐藏字段的保存数据
     *
     * 请不要删除或覆盖这些方法和数据，它们是混入提供的核心功能。
     */

  methods: {
    mouseoverType,
    mouseleaveType,
    filterObjKeys,
    getMasterBaseData,
    getChangeApplyCurrentFiled,
    getLockInfo,
    deepClone,
    showFn(type, status) {
      return this.visible[type] || false;
    },

    /**
     * @description: 初始化数据
     * @return {*}
     */
    initInfo() {
      const codeTypeStr = "warehouse_type";
      this.getMasterBaseData(codeTypeStr);
      this.GetBaseDataInt();
    },


    // 新增的时候获取该用户在该页面的权限 
    getAddFeldPermission(){
      GetFieldPermissions().then(res => {
        //处理权限数据，获取可编辑的数据
        this.getFeldEditPermission(res.data.res_content)
        // 处理权限数据，获取用户禁用，隐藏的数据
        this.getFeldPermission(res.data.res_content)
      })
    },

    /**
     * @description: 初始化数据Int类型
     * @return {*}
     */
    GetBaseDataInt() {
      GetBaseDataInt({
        codetypes:
          "BasicDataStatus,common_bool,,warehouse_wms_type,action_flag,warehouse_use,warehouse_category,warehouse_type",
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = {
            ...this.baseInfo,
            ...response.data.res_content,
          };
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
      // 大仓编码
      Api.GetWarehouseInfo({ type: 1 }).then((res) => {
        if (+res.data.res_status_code === 0) {
          this.supplyWarehouse = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });

      /**
       * @description: 缙嘉内部集团的下拉数据源
       * @return {*}
       */
      GetJjGroupCompany().then((res) => {
        if (res.data.res_status_code === "0") {
          this.companyCodeList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },

    /**
     * @description: 委外供应商远程搜索
     * @param {*} query
     * @return {*}
     */

    remoteSupplierSearch(query) {
      if (query) {
        this.GetSupplier(query);
      } else {
        this.outsourcedSuppliers = [];
      }
    },

    GetSupplier: debounce(async function (query) {
      try {
        const res = await GetMerchantList({
          name: query,
          page_size: 20,
          page_no: 1,
        });
        if (+res.data.res_status_code === 0) {
          this.outsourcedSuppliers = res.data.res_content.data_list.map(
            (item) => {
              return {
                ...item,
                code: parseInt(item.code, 10),
              };
            }
          );
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      } catch (err) {
        this.$message.error("获取委外供应商失败");
      }
    }, 500),

    async initFormData(formData, fieldPermissionList) {
      // 获取用户字段权限
      this.getFeldPermission(fieldPermissionList)
      this.getFeldEditPermission(fieldPermissionList)
      const obj = {};
      getLockInfo(formData.id, 9).then((res) => {
        const changeArr = res.data.res_content;
        changeArr.forEach((item) => {
          const key = item.value;
          this.changeObjYellow[key] = item.title;
        });
        if (this.applyId) {
          // 查询当前变更字段
          this.getChangeApplyCurrentFiled(this.applyId)
            .then((res) => {
              this.redList = res.data.res_content.map((item) => item.value);
              const changeArr = res.data.res_content;
              changeArr.forEach((item) => {
                if (item.value === "xn_list" || item.value === "status_list") {
                  return; // 如果 item.value 是 'xn_list'，则跳过当前循环
                }
                const key = item.value;
                obj[key] = item.current_value;
                if (key === "outsource_provider") {
                  obj.outsource_provider_name = item.current_value_text;
                }
                this.changeObjRed[key] = item.title;
              });
              // 根据变更字段更新
              this.formData = { ...formData, ...obj };
              this.formatData();
            })
            .catch(() => {
              this.$message.error("获取变更字段失败");
            });
        } else {
          this.formData = formData;
          this.formatData();
        }
      });
    },

    formatData() {
      if (this.formData.is_enable_stock_status === 1) {
        this.GetStatusDataInt();
      }
      this.arrTransferInt.forEach((key) => {
        if (this.formData[key] && this.formData[key] !== null) {
          this.formData[key] = Number(this.formData[key]);
        }
      });
      this.remoteSupplierSearch(this.formData.outsource_provider_name);
      this.$emit("finish");
    },

    /**
     * @description: 已经有的数据不允许删除
     * @param {*} row
     * @return {*}
     */
    selectInit(row) {
      if (row.id === 0) {
        return true;
      }
    },

    selectStatusInit(row) {
      return row.warehouse_no ? false : true;
    },

    /**
     * @description: 新增逻辑仓明细行
     * @return {*}
     */

    addRow() {
      const initRow = {
        id: 0,
        code: "",
        name: "",
        warehouse_name: "",
        warehouse_no: "",
        status: 0,
      };
      this.formData.xn_list.push(initRow);
    },

    /**
     * @description: 勾选事件
     * @param {*} val - 勾选的明细列表数据
     * @return {*}
     */
    getSelectionData(val) {
      this.multipleData = val;
    },

    /**
     * @description:
     * @return {*}
     */
    /**
     * @description: 页面假删除
     * @param {*}
     * @return {*}
     */
    handleRemove() {
      if (this.multipleData.length === 0) {
        return this.$message.error("请先勾选要删除的数据");
      }
      this.formData.xn_list.forEach((item, index) => {
        this.$set(item, "index", index);
      });
      const _multipleData = this.multipleData.slice(0);
      const indexArr = _multipleData.map((item, index) => item.index);
      this.listRowDel(indexArr);
    },

    /**
     * @description: 删除事件
     * @param {*} indexArr
     * @return {*}
     */
    listRowDel(indexArr) {
      this.$confirm("确认删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          const list = this.formData.xn_list;
          const newList = [];
          list.forEach((element, index) => {
            if (indexArr.indexOf(element.index) < 0) {
              newList.push(element);
            }
          });
          // this.multipleData = newList
          this.$set(this.formData, "xn_list", newList);
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消",
          });
        });
    },

    /**
     * @description: 禁用下拉选项
     * @param {*} code
     * @return {*}
     */
    isDisabled(code) {
      return this.selectedCodes.includes(code);
    },

    isStatusDisabled(code) {
      return this.selectedStatusCodes.includes(code);
    },

    /**
     * @description: 从formData.xn_list提取所有已选代码
     * @return {*}
     */
    updateSelectedCodes() {
      this.selectedCodes =
        this.formData.xn_list && this.formData.xn_list.map((x) => x.code);
    },

    /**
     * @description: 当一盘货标识是"是" 仓库类型是"实体仓" 且禁用
     * @param {*} value
     * @return {*}
     */
    handleInventoryChange(value) {
      if (value === 1) {
        // 设置仓库类型为“实体仓”，并禁用选择
        this.$set(this.formData, "warehouse_category", 1);
      } else {
        // 新增的时候，一盘货标识切换为否，清空关联状态数据
        if (+this.type === 1) {
          this.$set(this.formData, "xn_list", []);
        }
      }
      this.GetStatusDataIntHandle();
    },

    /**
     * @description: 保存
     * @return {*}
     */
    async submitForm() {
      // / 先清除表单的验证状态
      this.$refs['ruleForm'].clearValidate();
      const filteredRules = await  this.getMandatoryFieldProcessing(this.rulesConfig) // 过滤隐藏字段的校验规则
      // 更新校验规则
      this.$set(this, 'rules', filteredRules);
      this.$refs["ruleForm"].validate((valid) => {
        if (valid) {
          this.$emit("saveCmtDetail", this.formData);
        } else {
          return false;
        }
      });
    },

    /**
     * @description: 复制
     * @return {*}
     */
    copyDoc() {
      this.formData.id = 0;
      this.formData.status = 20;
      this.formData.warehouse_no = "";
      this.changeObj = {};
      this.changeObjYellow = {};
    },

    // 开启库存状态
    handleOpenInventoryChange(value) {
      if (value === 1) {
        // 获取库存状态数据
        this.GetStatusDataInt();
      } else {
        this.$set(this.formData, "status_list", []);
      }
    },

    // 获取库存状态数据
    async GetStatusDataInt() {
      const listQuery = {
        is_enable: 1,
      };
      const PageInfo = {
        page_no: 1,
        page_size: 1000,
      };
      const params = {
        module: "erp",
        docModel: "WarehouseStockConfig",
        queryName: "GetStockStatusConfigPageList",
        Query: {
          ...listQuery,
        },
        ...PageInfo,
      };
      const res = await this.GetPageTurnList(params);
      if (res) {
        const { data_list } = res;
        // formData.status_list,将status_name赋值给name，删掉status_name字段
        data_list.forEach((item) => {
          item.id = 0;
          item.name = item.status_name;
          item.code = item.status_no;
          // 记录原始数据
          item.is_old_stock_name = item.is_stock_name;
          item.is_old_stock = item.is_stock;

          delete item.status_name;
        });
        // 下拉数据源
        this.stausList = deepClone(data_list);
        // 关联的数据,新增的时候赋值
        if (+this.type === 1) {
          this.$set(this.formData, "status_list", data_list);
        } else {
          // 编辑的时候，将已有的数据和下拉数据源做对比，如果已有的数据和下拉数据源中数据相等，则将下拉数据源中对应的is_stock_name，is_stock赋值给已有的数据中的is_old_stock，is_old_stock_name
          this.formData.status_list.forEach((item) => {
            const status = this.stausList.find(
              (status) => status.code === item.code
            );
            if (status) {
              item.is_old_stock_name = status.is_stock_name;
              item.is_old_stock = status.is_stock;
            }
          });
        }
      }
    },

    // 删除关联状态仓
    handleStatusRemove() {
      if (this.multipleStatusData.length === 0) {
        return this.$message.error("请先勾选要删除的数据");
      }
      // 删除选中的数据
      this.formData.status_list = this.formData.status_list.filter((item) => {
        return !this.multipleStatusData.some(
          (status) => status.code === item.code
        );
      });
    },
    addStatusRow() {
      const initRow = {
        id: 0,
        code: "",
        name: "",
        is_stock_name: "",
      };
      this.formData.status_list.push(initRow);
    },

    getStatusSelectionData(val) {
      this.multipleStatusData = val;
    },

    changeStatus(row) {
      // 在下拉数据源中拿到对应的数控
      const status = this.stausList.find((item) => item.code === row.code);
      if (status) {
        row.name = status.name;
        // 如果可计入库存为否，将is_stock_name，is_stock赋值为否，0
        row.is_stock_name =
          this.formData.is_stock === 1 ? status.is_stock_name : "否";
        row.is_stock = this.formData.is_stock === 1 ? status.is_stock : 0;
        // 记录原始数据
        row.is_old_stock_name = status.is_stock_name;
        row.is_old_stock = status.is_stock;
      }
    },
    handleIsStockChange(value) {
      if (value === 1) {
        this.formData.status_list.forEach((item) => {
          item.is_stock_name = item.is_old_stock_name;
          item.is_stock = item.is_old_stock;
        });
      } else {
        this.formData.status_list.forEach((item) => {
          item.is_stock_name = "否";
          item.is_stock = 0;
        });
      }
    },

    GetStatusDataIntHandle() {
      // 判断[仓库用途=生产加工商][一盘货标识=否][是否开启库存状态=是]时，获取库存状态数据，否则清空库存状态数据
      if (
        this.formData.warehouse_use === 2 &&
        this.formData.is_share_inventory === 0 &&
        this.formData.is_enable_stock_status === 1
      ) {
        this.GetStatusDataInt();
      } else {
        this.formData.status_list = [];
        // 是否开启库存状态 为 空
        this.$set(this.formData, "is_enable_stock_status", 0);
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.yellow {
  ::v-deep .el-textarea.is-disabled .el-textarea__inner {
    border-color: #f59a23 !important;
    & .el-textarea.is-disabled .el-textarea__inner {
      border-color: #f59a23;
    }
  }
}
.max-width {
  width: 100%;
  /deep/ .el-select {
    width: 100%;
  }
  /deep/ .el-input-number {
    width: 100%;
  }
}
.tipsIcon {
  font-size: 10px;
  color: #aaa;
}
.pad_bottom10 {
  margin-bottom: 10px;
}
</style>
