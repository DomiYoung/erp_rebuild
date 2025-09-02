<!--
 * @Author: etong
 * @Date: 2021-08-04 11:35:09
 * @LastEditTime: 2022-03-17 17:56:24
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\components\CommonTable\commonTableItem.vue
 * Think first, Program later
-->
<script>
import { amountFormat, number_format, parseTime } from '@/utils/index'
export default {
  name: 'CommonTableItem',
  props: {
    item: {
      type: Object,
      required: true
    },
    scopeRow: {
      type: Object,
      required: true
    },
    slotsArr: {
      type: Object

    }
  },
  data: function() {
    return {
      BASE_CDN_API: process.env.BASE_CDN_API
    }
  },
  created() {
  },
  methods: {
    /**
     * @description: 将字符串转为json对象
     * @param {*}
     * @return {*}
     */
    convertStringToObj(str) {
      // 此处使用try catch 防止 json.parse 报错 导致程序出错
      try {
        return str && typeof str === 'string' ? eval('(' + str + ')') : {}
      } catch (error) {
        return {}
      }
    },
    /**
     * @description: 渲染链接
     * @param {*}
     * @return {*}
     */
    renderLink(baseurl, item, scopeRow) {
      const memoObj = this.convertStringToObj(item['memo']) || {}
      // 如何判定memo拓展字段中都是url需要的字段 暂时无法确定
      // return baseurl ? `${baseurl}/?${this.parseMemoToJoinUrl(memoObj)}` : '###'
      return item.field_type === 'innerLink' ? this.parseMemoToJoinUrl(memoObj, scopeRow) : this.parseMemoToOuterLink(memoObj, baseurl)
    },
    /**
     * @description: 转化memo拼接到需要跳转的url
     * @param {*} item 配置memo项json转的对象
     * @param {*} scopeRow 当前行数据
     * @return {*}
     */
    parseMemoToJoinUrl(item, scopeRow) {
      if (Object.prototype.toString.call(item) !== '[object Object]') return ''
      const { path, ..._router } = item
      const queryParams = []
      // 容错在配置memo 跳转路由没有加斜杠问题
      path && queryParams.push(`#${path.slice(0, 1) === '/' ? '' : '/'}${path}?`)
      for (const key in _router) {
        if (_router.hasOwnProperty(key)) {
          // id 特殊处理 idcode就是Id 是选择使用行数据中哪个字段来给查询详情时id赋值
          const val = _router[key]
          queryParams.push(`${key === 'idcode' ? 'id' : key}=${key === 'idcode' ? scopeRow[_router[key]] || scopeRow['id'] || '' : val || ''}`)
        }
      }
      queryParams.push(`t=${+new Date()}`)
      return queryParams.join('&')
    },
    /**
     * @description: 外部链接拼接
     * @param {*}
     * @return {*}
     */
    parseMemoToOuterLink(item, url) {
      if (Object.prototype.toString.call(item) !== '[object Object]') return ''
      const { iscdnTypeDownload } = item
      return iscdnTypeDownload ? this.BASE_CDN_API + url : url
    }
  },
  // { props: { item, scopeRow }, data, listeners, children, slots, scopedSlots }
  render: function(h) {
    const { item, slotsArr, $slots, $scopedSlots, scopeRow: { row, $index }} = this

    let str = ''
    const keyIndex = item.field_code + '_' + $index
    if (item.is_slot > 0) {
      // <!-- 具名插槽 当isSlot为1 需要特殊 处理 name 为field_code -->
      // <!--
      // eg: 1. 效期 后端返回 开始时间字段 和 结束时间字段
      //     2. 需要特殊展示的单号 活动对象等
      //     3. 点击事件
      //     4. 超链接
      //     5. 状态等tag
      //     6. 预留 (图片)
      // -->
      str = <slot name={item.field_code} key={keyIndex} row={ row } index={ $index } />
      if (item.field_code === 'asn_stockin_no') {
        console.log('slotsArr[item.field_code]', slotsArr[item.field_code]({
          row,
          index: $index
        }))
      }
      return (<template style='display:inline-block'>
        {slotsArr[item.field_code] && slotsArr[item.field_code]({
          row,
          index: $index
        })}
      </template>
      )
    }
    if (row[item.field_code]) {
      switch (item.field_type) {
        case '':
        case undefined:
        case 'string':
        // <!-- 正常的整数 负数 string -->
          str =
            <span key={keyIndex}>
              {
                row[item.field_code]
              }
            </span>
          break
        case 'number':
        // <!-- 两位小数的 金额 -->
          str =
            <span key={keyIndex}>
              {
                amountFormat(row[item.field_code])
              }
            </span>
          break
        case 'int':
        // <!-- 数字(千分符) int -->
          str = <span key={keyIndex}>
            {
              number_format(row[item.field_code], 0)
            }
          </span>
          break
        case 'int6':
        // <!-- 数字(千分符) int(6位) -->
          str = <span key={keyIndex}>
            {
              number_format(row[item.field_code], 6)
            }
          </span>
          break
        case 'datetime':
        // <!-- 时间(年月日)格式处理 -->
          str = <span key={keyIndex}>
            {
              parseTime(row[item.field_code], '{y}-{m}-{d}')
            }
          </span>
          break
        case 'time':
        // <!-- 时间格式处理 -->
          str = <span key={keyIndex}>
            {
              parseTime(row[item.field_code])
            }
          </span>
          break
        case 'percent':
        // <!-- 百分比格式处理 -->
          str = <span key={keyIndex}>
            {
              row[item.field_code] * 100
            }%
          </span>
          break
        case /erLink/.test(item.field_type) && row[item.field_code]:
        // <!-- 内外部链接 -->
          str = <el-link
            key={keyIndex}
            href={this.renderLink(row[item.field_code], item, row)}
            target={item.field_type === 'outerLink' ? '_blank' : ''}
            type='primary'
            style='line-height:16px;vertical-align: baseline;'
          >
            {
              this.convertStringToObj(item['memo'])['linkLabel'] || row[item.field_code]
            }
          </el-link>
          break
        case 'pic':
        // <!-- 图片 -->
          str = <el-image
            key={keyIndex}
            src={row[item.field_code] ? this.BASE_CDN_API + row[item.field_code] : ''}
            alt={row[item.field_code] || ''}
            fit='scale-down'
          />
          break
        default:
          str = <span key={keyIndex}>{ row[item.field_code] }</span>
          break
      }
    }

    return str
  }

}
</script>
