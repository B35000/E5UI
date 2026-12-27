// Copyright (c) 2023 - Present, Bry Onyoni
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in
// all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE, TITLE AND NON-INFRINGEMENT. IN NO EVENT
// SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR
// OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
// FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
// IN THE SOFTWARE.
import React, { Component } from 'react';
import ViewGroups from './../components/view_groups'
import Tags from './../components/tags';
import NumberPicker from './../components/number_picker';
import TextInput from './../components/text_input';

import { SwipeableList, SwipeableListItem } from '@sandstreamdev/react-swipeable-list';
import '@sandstreamdev/react-swipeable-list/dist/styles.css';

import { Virtuoso } from "react-virtuoso";
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

var bigInt = require("big-integer");

function bgN(number, power) {
  return bigInt((number+"e"+power)).toString();
}

function number_with_commas(x) {
    if(x == null) x = '';
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

class ViewTagTelemetry extends Component {
    
    state = {
        selected: 0, section: null, typed_search_tag: null, selected_searched_tag: null, get_tag_telemetry_title_tags_object: this.get_tag_telemetry_title_tags_object('????', false),

        selected_time_filter_chart_tags_object:this.selected_time_filter_chart_tags_object(),
        selected_time_filter_chart_tags_object2:this.selected_time_filter_chart_tags_object(),
        selected_price_distribution_change_tags_object:this.selected_price_distribution_change_tags_object()
    };

    get_tag_telemetry_title_tags_object(tag, is_following){
        const val = is_following == true ? 1 : 0;
        const obj = {
            'i':{
                active:'e', 
            },
            'e':[
                ['or','',0], ['e', tag], [val]
            ],
        };

        return obj
    }

    selected_time_filter_chart_tags_object(){
        return{
            'i':{
                active:'e', 
            },
            'e':[
                ['xor','',0], ['e','1h','24h', '7d', '30d', '6mo', this.props.app_state.loc['1416']/* 'all-time' */], [6]
            ],
        };
    }

    selected_price_distribution_change_tags_object(){
        return{
            'i':{
                active:'e', 
            },
            'e':[
                ['xor','',0], ['e', this.props.app_state.loc['2336ca']/* 'average' */, this.props.app_state.loc['2336bz']/* 'top-20%' */,this.props.app_state.loc['2336by']/* 'bottom-20%' */], [1]
            ],
        };
    }








    set_data(section, tag){
        var is_following = false;
        if(section == '?'){
            is_following = this.props.app_state.job_section_tags.indexOf(tag) != -1;
        }
        else{
            is_following = this.props.app_state.explore_section_tags.indexOf(tag) != -1;
        }
        this.setState({section: section, typed_search_tag: tag, selected_searched_tag: tag, get_tag_telemetry_title_tags_object: this.get_tag_telemetry_title_tags_object(tag, is_following)})
    }








    render(){
        return(
            <div style={{'padding':'10px 10px 0px 10px'}}>
                <Tags font={this.props.app_state.font} app_state={this.props.app_state} page_tags_object={this.state.get_tag_telemetry_title_tags_object} tag_size={'l'} when_tags_updated={this.when_get_tag_telemetry_title_tags_object_updated.bind(this)} theme={this.props.theme}/>

                {this.render_everything()}
            </div>
        )
    }

    when_get_tag_telemetry_title_tags_object_updated(tag_obj){
        this.setState({get_tag_telemetry_title_tags_object: tag_obj});
        if(this.state.section == '?'){
            this.props.when_select_deselect_work_tag2(this.state.typed_search_tag, 0);
        }else{
            this.props.when_select_deselect_explore_tag2(this.state.typed_search_tag, 0);
        }
    }


    render_everything(){
        if(this.state.typed_search_tag == null) return;
        var size = this.props.size
        if(size == 's'){
            return(
                <div>
                    {this.render_tag_data()}
                    {this.render_detail_item('0')}
                    {this.render_tag_data2()}
                    {this.render_detail_item('0')}
                    {this.render_detail_item('0')}
                </div>
            )
        }
        else if(size == 'm'){
            return(
                <div className="row">
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_tag_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-6" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_tag_data2()}
                    </div>
                </div>
            )
        }
        else if(size == 'l'){
            return(
                <div className="row">
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_tag_data()}
                        {this.render_detail_item('0')}
                        {this.render_detail_item('0')}
                    </div>
                    <div className="col-5" style={{'padding': '10px 10px 10px 10px'}}>
                        {this.render_tag_data2()}
                    </div>
                </div>
            )
        }
    }

    render_tag_data(){
        const tag = this.state.selected_searched_tag
        return(
            <div style={{}}>
                {this.props.app_state.is_searching_tag_price_data == true && (
                    <div>
                        {this.render_skeleton_object()}
                    </div>
                )}
                {this.props.app_state.is_searching_tag_price_data == false && (
                    <div>
                        {this.render_selected_tag_trend_data()}
                    </div>
                )}

                {(this.props.app_state.tag_trend_data[tag] == null || (this.props.app_state.tag_trend_data[tag] != null && this.props.app_state.tag_trend_data[tag].length == 0)) && this.props.app_state.is_searching_tag_price_data == false && (
                    <div>
                        {this.render_empty_object()}
                    </div>
                )}
                
            </div>
        )
    }

    render_tag_data2(){
        const tag = this.state.selected_searched_tag
        return(
            <div style={{}}>
                {this.props.app_state.is_searching_tag_price_data == true && (
                    <div>
                        {this.render_small_skeleton_object()}
                        {this.render_small_skeleton_object()}
                    </div>
                )}
                {this.props.app_state.is_searching_tag_price_data == false && (
                    <div>
                        {this.render_selected_tag_data()}
                    </div>
                )}

                {(this.props.app_state.tag_price_data[tag] == null || (this.props.app_state.tag_price_data[tag] != null && this.props.app_state.tag_price_data[tag].length == 0)) && this.props.app_state.is_searching_tag_price_data == false && (
                    <div>
                        {this.render_empty_views(3)}
                    </div>
                )}
                
            </div>
        )
    }

    render_selected_tag_data(){
        const tag = this.state.selected_searched_tag
        // console.log('render_selected_tag_data', 'tag loaded data', this.props.app_state.tag_price_data, this.props.app_state.tag_trend_data);

        if(this.props.app_state.tag_price_data[tag] != null && this.props.app_state.tag_price_data[tag].length > 0){
            const price_data = this.props.app_state.tag_price_data[tag]
            const unfiltered_sorted_price_data = this.sortByAttributeDescending(price_data, 'time').reverse()
            const filter_time = this.get_filter_end_time(this.state.selected_time_filter_chart_tags_object)
            const sorted_price_data = unfiltered_sorted_price_data.filter(function (price_hit) {
                return (price_hit['time'] > filter_time)
            });
            const selected_e5_item = this.state.selected_search_e5 || this.props.app_state.selected_e5
            const { used_token_ids, used_token_price_data, used_tokens_max, used_tokens_min } = this.get_tags_used_tokens_and_price_data(sorted_price_data, selected_e5_item)

            const selected_token_pos = this.get_selected_token()
            const selected_token = used_token_ids[selected_token_pos]

            const new_dps = this.get_transaction_tag_data_points(used_token_price_data, selected_token, used_tokens_max)
            const selected_e5 = selected_e5_item

            const largest = used_tokens_max[selected_token]
            const smallest = used_tokens_min[selected_token]
            const average = bigInt(largest).plus(smallest).divide(2)


            const used_token_price_items = this.get_tags_price_distribution_data(sorted_price_data, selected_e5_item)
            const new_dps2 = this.get_transaction_average_change_data_points(used_token_price_items[selected_token])

            return(
                <div>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2507e']/* 'Price Distribution.' */, 'details':this.props.app_state.loc['2507f']/* `A chart containing hits at certain price points for your selected tag.` */, 'size':'l'})}
                    <div style={{height: 10}}/>

                    {this.load_preferred_e5_ui()}
                    <div style={{height: 10}}/>

                    <Tags font={this.props.app_state.font} page_tags_object={this.state.selected_time_filter_chart_tags_object} tag_size={'l'} when_tags_updated={this.when_selected_time_filter_chart_tags_object_updated.bind(this)} theme={this.props.theme}/>

                    {this.render_detail_item('6', {'final_data_points':new_dps.new_dps, 'y_axis_units':' '+this.props.app_state.loc['2507i']/* hits */})}
                    <div style={{height: 10}}/>

                    {this.render_used_tokens(used_token_ids, selected_e5, selected_token)}
                    <div style={{height: 10}}/>

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2642cg']/* 'Y-Axis: ' */+this.props.app_state.loc['2507h']/* Transaction Hits */, 'details':this.props.app_state.loc['2507g']/* 'X-Axis: Price' */, 'size':'s'})}
                    <div style={{height: 10}}/>

                    <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 5px 5px 5px','border-radius': '8px' }} onClick={() => this.props.view_number({'title':this.props.app_state.loc['2509bl']/* 'Largest amount in $ recorded.' */.replace('$', this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[selected_e5+selected_token]), 'number':largest, 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[selected_token]})}>
                        {this.render_detail_item('2', {'style':'l','title': this.props.app_state.loc['2509bl']/* 'Largest amount in $ recorded.' */.replace('$', this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[selected_e5+selected_token]), 'subtitle':this.format_power_figure(largest), 'barwidth':this.calculate_bar_width(largest), 'number':this.format_account_balance_figure(largest), 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[selected_token] })}
                    </div>
                    <div style={{height: 10}}/>

                    <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 5px 5px 5px','border-radius': '8px' }} onClick={() => this.props.view_number({'title':this.props.app_state.loc['2509bm']/* 'Smallest amount in $ recorded.' */.replace('$', this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[selected_e5+selected_token]), 'number':smallest, 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[selected_token]})}>
                        {this.render_detail_item('2', {'style':'l','title': this.props.app_state.loc['2509bm']/* 'Smallest amount in $ recorded.' */.replace('$', this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[selected_e5+selected_token]), 'subtitle':this.format_power_figure(smallest), 'barwidth':this.calculate_bar_width(smallest), 'number':this.format_account_balance_figure(smallest), 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[selected_token] })}
                    </div>
                    <div style={{height: 10}}/>

                    <div style={{'background-color': this.props.theme['view_group_card_item_background'], 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 0px','padding': '10px 5px 5px 5px','border-radius': '8px' }} onClick={() => this.props.view_number({'title':this.props.app_state.loc['2509bn']/* 'Average $ Amount Used.' */.replace('$', this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[selected_e5+selected_token]), 'number':average, 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[selected_token]})}>
                        {this.render_detail_item('2', {'style':'l','title': this.props.app_state.loc['2509bn']/* 'Average $ Amount Used.' */.replace('$', this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[selected_e5+selected_token]), 'subtitle':this.format_power_figure(average), 'barwidth':this.calculate_bar_width(average), 'number':this.format_account_balance_figure(average), 'relativepower':this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[selected_token] })}
                    </div>

                    {this.render_detail_item('0')}

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2336bw']/* 'Change In Averages.' */, 'details':this.props.app_state.loc['2336bx']/* `A chart containing the changes in the average prices used over time.` */, 'size':'l'})}
                    <div style={{height: 10}}/>

                    <Tags font={this.props.app_state.font} page_tags_object={this.state.selected_price_distribution_change_tags_object} tag_size={'l'} when_tags_updated={this.when_selected_price_distribution_change_tags_object_updated.bind(this)} theme={this.props.theme}/>

                    {this.render_detail_item('6', {'dataPoints':new_dps2.dps, 'start_time':new_dps2.start_time, 'scale':new_dps2.scale})}
                    <div style={{height: 10}}/>

                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2642cg']/* 'Y-Axis: ' */+this.props.app_state.loc['2336cb']/* Y-Axis: Average Prices */, 'details':this.props.app_state.loc['2336cc']/* 'X-Axis: Time' */, 'size':'s'})}
                </div>
            )
        }
    }

    when_selected_price_distribution_change_tags_object_updated(tag_obj){
        this.setState({selected_price_distribution_change_tags_object: tag_obj})
    }

    when_selected_time_filter_chart_tags_object_updated(tag_obj){
        this.setState({selected_time_filter_chart_tags_object: tag_obj})
    }

    get_filter_end_time(selected_time_filter_chart_tags_object){
        var selected_item = this.get_selected_item(selected_time_filter_chart_tags_object, selected_time_filter_chart_tags_object['i'].active)

        var filter_value = 60*60
        if(selected_item == '1h'){
            filter_value = 60*60
        }
        else if(selected_item == '24h'){
            filter_value = 60*60*24
        }
        else if(selected_item == '7d'){
            filter_value = 60*60*24*7
        }
        else if(selected_item == '30d'){
            filter_value = 60*60*24*30
        }
        else if(selected_item == '6mo'){
            filter_value = 60*60*24*30*6
        }
        else if(selected_item == this.props.app_state.loc['1416']/* 'all-time' */){
            filter_value = 10**10
        }

        return Date.now() - (filter_value * 1000)
    }

    get_tags_used_tokens_and_price_data(sorted_price_data, filter_e5){
        const used_token_ids = []
        const used_token_price_data = {}
        const used_tokens_max = {}
        const used_tokens_min = {}
        const sorted_price_data_to_use = sorted_price_data.filter(function (data_point) {
            return (data_point['e5'] == filter_e5)
        });
        sorted_price_data_to_use.forEach(data_point => {
            const tag_data = data_point['tag_data']
            const amounts = tag_data['amounts']
            amounts.forEach(item => {
                const exchange_id = item['id']
                const amount = item['amount']
                if(!used_token_ids.includes(exchange_id)){
                    used_token_ids.push(exchange_id) 
                    used_tokens_max[exchange_id] = 0 
                    used_tokens_min[exchange_id] = 0 
                }
                if(used_token_price_data[exchange_id] == null){
                    used_token_price_data[exchange_id] = []
                }
                used_token_price_data[exchange_id].push(amount)
                if(bigInt(used_tokens_max[exchange_id]).lesser(amount)){
                    used_tokens_max[exchange_id] = bigInt(amount)
                }
                if(bigInt(used_tokens_min[exchange_id]).greater(amount) || used_tokens_min[exchange_id] == 0){
                    used_tokens_min[exchange_id] = bigInt(amount)
                }
            });
        });

        return { used_token_ids, used_token_price_data, used_tokens_max, used_tokens_min }
    }

    get_tags_price_distribution_data(sorted_price_data, filter_e5){
        const sorted_price_data_to_use = sorted_price_data.filter(function (data_point) {
            return (data_point['e5'] == filter_e5)
        });

        const used_token_price_items = {}
        sorted_price_data_to_use.forEach(data_point => {
            const tag_data = data_point['tag_data']
            const amounts = tag_data['amounts']
            const time = data_point['time']
            const time_group = Math.floor(parseInt(time) / (1000*60*60*24))
            amounts.forEach(item => {
                const exchange_id = item['id']
                const amount = item['amount']
                if(used_token_price_items[exchange_id] == null){
                    used_token_price_items[exchange_id] = {}
                }
                if(used_token_price_items[exchange_id][time_group] == null){
                    used_token_price_items[exchange_id][time_group] = []
                }
                used_token_price_items[exchange_id][time_group].push(amount)
                
            });
        });

        Object.keys(used_token_price_items).forEach(exchange_id => {
            Object.keys(used_token_price_items[exchange_id]).forEach(time_group => {
                used_token_price_items[exchange_id][time_group] = this.sort_big_int_array_by_descending_order(used_token_price_items[exchange_id][time_group])
            });
        });

        // console.log('get_tags_price_distribution_data', 'used_token_price_items', used_token_price_items)

        return used_token_price_items
    }

    sort_big_int_array_by_descending_order(array){
        return array.sort((a, b) => {
            if (bigInt(a).greater(b)) return -1;
            if (bigInt(a).lesser(b)) return 1;
            return 0;
        })
    }

    get_selected_token(){
        return this.state.selected_token_tag || 0
    }

    get_average_of_array(arr){
        var total = bigInt(0)
        if(arr.length == 0){
            return total
        }
        arr.forEach(number => {
            total = bigInt(total).plus(number)
        });
        return bigInt(total).divide(arr.length)
    }

    get_transaction_average_change_data_points(token_price_distribution_data){
        const data = []
        const time_groups = Object.keys(token_price_distribution_data)
        var largest = bigInt(0)
        const selected_item = this.get_selected_item(this.state.selected_price_distribution_change_tags_object, 'e')
        const start_time = time_groups.length > 0 ? (time_groups[0]*(1000*60*60*24)) : Date.now()-(1000*60*60*24)
        try{
            for(var i=0; i<time_groups.length; i++){
                const focused_time_group = time_groups[i]
                const time_group_prices_data = token_price_distribution_data[focused_time_group]
                const c = time_group_prices_data.length
                const top_20_items = time_group_prices_data.slice(Math.floor(0.8*c), c-1)
                const bottom_20_items = time_group_prices_data.slice(0, Math.floor(0.2*c))
                
                const top_20_items_average = this.get_average_of_array(top_20_items)
                const bottom_20_items_average = this.get_average_of_array(bottom_20_items)
                const all_average = this.get_average_of_array(time_group_prices_data)

                if(selected_item == this.props.app_state.loc['2336ca']/* 'average' */){
                    data.push(all_average)
                    if(bigInt(largest).lesser(all_average)){
                        largest = all_average
                    }
                }
                else if(selected_item == this.props.app_state.loc['2336bz']/* 'top-20%' */){
                    data.push(top_20_items)
                    if(bigInt(largest).lesser(top_20_items)){
                        largest = top_20_items
                    }
                }
                else if(selected_item == this.props.app_state.loc['2336by']/* 'bottom-20%' */){
                    data.push(bottom_20_items_average)
                    if(bigInt(largest).lesser(bottom_20_items_average)){
                        largest = bottom_20_items_average
                    }
                }

                if(i==time_groups.length-1){
                    const date_to_use = Math.floor(Date.now() / (1000*60*60*24))
                    var diff = date_to_use - focused_time_group
                    console.log('average_change_data', 'diff', date_to_use, focused_time_group, diff)
                    for(var t=0; t<diff; t+=5){
                        data.push(data[data.length-1])      
                    }
                }
                else{
                    var diff = time_groups[i+1] - time_groups[i]
                    console.log('average_change_data', 'diff2', time_groups[i+1], time_groups[i], diff)
                    for(var t=0; t<diff; t+=5){
                        data.push(data[data.length-1])      
                    }
                }
                
            }
        }catch(e){
            console.log('average_change_data','error', e)
        }


        console.log('average_change_data', 'data', data)

        var xVal = 1, yVal = 0;
        var dps = [];
        var noOfDps = 100;
        var factor = Math.round(data.length/noOfDps) +1;
        var largest_number = largest
        var recorded = false;
        for(var i = 0; i < noOfDps; i++) {
            if(largest_number == 0) yVal = 0
            else yVal = parseInt(bigInt(data[factor * xVal]).multiply(100).divide(largest_number))
            
            if(yVal != null && data[factor * xVal] != null){
                if(i%(Math.round(noOfDps/4)) == 0 && i != 0 && !recorded){
                    // recorded = true
                    dps.push({x: xVal,y: yVal, indexLabel: ""+this.format_account_balance_figure(data[factor * xVal])});//
                }else{
                    dps.push({x: xVal, y: yVal});//
                }
                xVal++;
            }
        }

        console.log('average_change_data', 'dps', dps)
        const scale = largest_number/100
        
        return { dps, start_time, scale }
    }

    get_transaction_tag_data_points(used_token_price_data, selected_token, used_tokens_max){
        const data = []
        const price_datapoints = used_token_price_data[selected_token]
        const used_token_max = used_tokens_max[selected_token]
        const price_datapoint_object = {}
        price_datapoints.forEach(data_item => {
            const step = bigInt(used_token_max).divide(1000).plus(1)
            const final_item = bigInt(data_item).divide(step).multiply(step)
            if(price_datapoint_object[final_item] == null){
                price_datapoint_object[final_item] = 0
            }
            price_datapoint_object[final_item]++
        });
        const price_data = Object.keys(price_datapoint_object)
        const price_datapoint_object_as_list = []
        price_data.forEach(price_target_set => {
            price_datapoint_object_as_list.push({'price': price_target_set, 'count': price_datapoint_object[price_target_set]})
        });

        const sorted_price_datapoint_object_as_list = this.sortByAttributeDescending(price_datapoint_object_as_list, 'price').reverse()

        var diff2 = 0.001
        data.push(diff2)
        while(diff2 < sorted_price_datapoint_object_as_list[0]['count']){
            diff2 = (data[data.length-1])*1.001
            data.push(diff2)
        }

        for(var i=0; i<sorted_price_datapoint_object_as_list.length; i++){
            const focused_item = sorted_price_datapoint_object_as_list[i]['count']
            data.push(focused_item)

            if(i==sorted_price_datapoint_object_as_list.length-1){
                var diff = sorted_price_datapoint_object_as_list[i]['count']
                while(diff > 0.0001){
                    diff = data[data.length-1]*0.999
                    data.push(diff)
                }
            }
            else{
                var diff = sorted_price_datapoint_object_as_list[i+1]['count'] - sorted_price_datapoint_object_as_list[i]['count']
                while(diff > 0.0001){
                    diff = data[data.length-1]*0.999
                    data.push(diff)
                }
            }
        }

        const starting_price = bigInt(sorted_price_datapoint_object_as_list[0]['price']).minus(bigInt(sorted_price_datapoint_object_as_list[0]['price']).divide(10000))

        const ending_price = bigInt(sorted_price_datapoint_object_as_list[sorted_price_datapoint_object_as_list.length - 1]['price']).divide(10000).plus(bigInt(sorted_price_datapoint_object_as_list[sorted_price_datapoint_object_as_list.length - 1]['price']))

        var xVal = 1, yVal = 0, original_y_val = 0;
        var dps = [];
        var largest = 0;
        var noOfDps = 100;
        var factor = Math.round(data.length/noOfDps) +1;
        for(var i = 0; i < noOfDps; i++) {
            if(i < 100 && data.length > 200 && xVal < 100 && (factor * (xVal+1)) < data.length){
                var sum = 0
                var slice = data.slice(factor * xVal, factor * (xVal+1))
                for(var j = 0; j < slice.length; j++) {
                    sum += slice[j]
                }
                var result = sum / (slice.length)
                original_y_val = result;
                // yVal =  parseInt(bigInt(result).multiply(100).divide(largest))
                yVal = result
            }
            else{
                original_y_val = data[factor * xVal]
                // yVal = parseInt(bigInt(data[factor * xVal]).multiply(100).divide(largest))
                yVal = data[factor * xVal]
            }
            if((largest) < (yVal)){
                largest = (yVal)
            }
            var indicator = Math.round(yVal) +' '+ this.props.app_state.loc['2507i']/* 'hits' */
            if(yVal != null && !isNaN(yVal)){
                if(i%(Math.round(noOfDps/3)) == 0 && i != 0 && yVal != 0){
                    dps.push({x: xVal,y: yVal, indexLabel:""+indicator});//
                }else{
                    dps.push({x: xVal, y: yVal});//
                }
                xVal++;
            }
        }


        const new_dps = []
        const diff_price = ending_price.minus(starting_price)
        const time_chunk_period = diff_price.divide(dps.length - 1);
        const token_symbol = this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[selected_token]
        dps.forEach((dp, index) => {
            const period_of_x = starting_price.plus(bigInt(dp.x).times(time_chunk_period))
            const final_x = this.format_account_balance_figure_minimized(period_of_x) /* + ' '+token_symbol */
            const new_label = dp['indexLabel'] == null ? null : dp['indexLabel']
            
            if(this.props.app_state.graph_type == 2){
                if(index % 3 == 0 || new_label != null){
                    new_dps.push({x: final_x, y: dp.y, label: new_label})
                }
            }else{
                new_dps.push({x: final_x, y: dp.y, label: new_label})
            }
        });

        return { new_dps }
    }

    render_used_tokens(items, e5, selected_token){
        return(
            <div style={{'margin':'3px 0px 0px 0px','padding': '0px 0px 0px 0px', 'background-color': 'transparent'}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    {items.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '0px 2px 1px 2px', '-ms-overflow-style':'none'}}>
                            {this.render_used_token_item(item, e5, index, selected_token)}
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    render_used_token_item(item, e5, index, selected_token){
        const title = this.get_all_sorted_objects_mappings(this.props.app_state.token_name_directory)[e5+item]
        const details = this.get_all_sorted_objects_mappings(this.props.app_state.token_directory)[item]
        const image = this.props.app_state.token_thumbnail_directory[e5][item]
        if(item == selected_token){
            return(
                <div onClick={() => this.when_used_token_clicked(item, e5, index)}>
                    {this.render_detail_item('14', {'title':title, 'image':image, 'details':details, 'size':'s', 'img_size':30})}
                    <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '3px 5px 0px 5px'}}/>
                </div>
            )
        }
        return(
            <div onClick={() => this.when_used_token_clicked(item, e5, index)}>
                {this.render_detail_item('14', {'title':title, 'image':image, 'details':details, 'size':'s', 'img_size':30})}
            </div>
        )
    }

    when_used_token_clicked(item, e5, index){
        this.setState({selected_token_tag: index})
    }

    load_active_e5s(){
        var active_e5s = []
        for(var i=0; i<this.props.app_state.e5s['data'].length; i++){
            var e5 = this.props.app_state.e5s['data'][i]
            if(this.props.app_state.e5s[e5].active == true){
                active_e5s.push(e5)
            }
        }
        return active_e5s
    }

    load_preferred_e5_ui(){
        var items = this.load_active_e5s()
        var items2 = [0, 1]
        return(
            <div style={{'margin':'3px 0px 0px 0px','padding': '0px 0px 0px 0px', 'background-color': 'transparent'}}>
                <ul style={{'list-style': 'none', 'padding': '0px 0px 0px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '1px', 'margin':'0px 0px 0px 0px','overflow-y': 'hidden'}}>
                    {items.map((item, index) => (
                        <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}} onClick={()=>this.when_e5_clicked(item)}>
                            {this.render_e5_item(item)}
                        </li>
                    ))}
                    {items2.map(() => (
                        <li style={{'display': 'inline-block', 'margin': '1px 2px 1px 2px', '-ms-overflow-style':'none'}}>
                            {this.render_empty_horizontal_list_item()}
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    render_empty_horizontal_list_item(){
        var background_color = this.props.theme['view_group_card_item_background']
        return(
            <div>
                <div style={{height:57, width:85, 'background-color': background_color, 'border-radius': '8px','padding':'10px','display': 'flex', 'align-items':'center','justify-content':'center'}}>
                    <div style={{'margin':'0px 0px 0px 0px'}}>
                        <img src={this.props.app_state.theme['letter']} style={{height:20 ,width:'auto'}} />
                    </div>
                </div>
            </div>
        )
    }

    render_e5_item(item){
        var image = this.props.app_state.e5s[item].e5_img
        var details = this.props.app_state.e5s[item].token
        if(this.state.selected_search_e5 == item){
            return(
                <div>
                    {this.render_detail_item('12', {'title':item, 'image':image,'details':details, 'size':'s'})}
                    <div style={{height:'1px', 'background-color':this.props.app_state.theme['line_color'], 'margin': '3px 5px 0px 5px'}}/>
                </div>
            )
        }else{
            return(
                <div>
                    {this.render_detail_item('12', {'title':item, 'image':image, 'details':details, 'size':'s'})}
                </div>
            )
        }
    }

    when_e5_clicked(item){
        this.setState({selected_search_e5: item})
    }

    render_selected_tag_trend_data(){
        const tag = this.state.selected_searched_tag
        if(this.props.app_state.tag_trend_data[tag] != null && this.props.app_state.tag_trend_data[tag].length > 0){
            const trend_data = this.props.app_state.tag_trend_data[tag]
            const sorted_trend_data = this.sortByAttributeDescending(trend_data, 'time').reverse()//from least recent to most recent

            const upload_data = sorted_trend_data.filter(function (trend_hit) {
                return (trend_hit['item_type'] == 'uploads')
            });
            const search_data = sorted_trend_data.filter(function (trend_hit) {
                return (trend_hit['item_type'] == 'views')
            });

            const filter_time = this.get_filter_end_time(this.state.selected_time_filter_chart_tags_object2)
            const upload_data_filtered = upload_data.filter(function (trend_hit) {
                return (trend_hit['time'] > filter_time)
            });
            const search_data_filtered = search_data.filter(function (trend_hit) {
                return (trend_hit['time'] > filter_time)
            });

            const upload_data_dps = this.get_upload_data_datapoints(upload_data_filtered)
            const search_data_dps = this.get_upload_data_datapoints(search_data_filtered)
            return(
                <div>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2509bd']/* 'Upload Hits' */, 'details':this.props.app_state.loc['2509be']/* 'Chart containing the average upload rates for objects using that tag.' */, 'size':'l'})}
                    <div style={{height: 10}}/>

                    {this.render_detail_item('6', {'dataPoints':upload_data_dps.dps, 'start_time': upload_data_dps.starting_time, 'end_time':upload_data_dps.ending_time})}
                    <div style={{height: 10}}/>
                    {this.render_detail_item('3', {'title':this.props.app_state.loc['2509bf']/* 'Y-Axis: Upload Hits.' */, 'details':this.props.app_state.loc['2391']/* 'X-Axis: Time' */, 'size':'s'})}


                    {search_data_filtered.length > 0 && (
                        <div>
                            {this.render_detail_item('0')}
                            {this.render_detail_item('3', {'title':this.props.app_state.loc['2509bg']/* 'Search Hits.' */, 'details':this.props.app_state.loc['2509bh']/* 'Chart containing the average search hits for objects using that tag.' */, 'size':'l'})}
                            <div style={{height: 10}}/>

                            {this.render_detail_item('6', {'dataPoints':search_data_dps.dps, 'start_time': search_data_dps.starting_time, 'end_time':search_data_dps.ending_time})}
                            <div style={{height: 10}}/>
                            {this.render_detail_item('3', {'title':this.props.app_state.loc['2509bi']/* 'Y-Axis: Search Hits.' */, 'details':this.props.app_state.loc['2391']/* 'X-Axis: Time' */, 'size':'s'})}
                            <div style={{height: 10}}/>

                            <Tags font={this.props.app_state.font} page_tags_object={this.state.selected_time_filter_chart_tags_object2} tag_size={'l'} when_tags_updated={this.when_selected_time_filter_chart_tags_object_updated2.bind(this)} theme={this.props.theme}/>
                        </div>
                    )}
                </div>
            )
        }
    }

    when_selected_time_filter_chart_tags_object_updated2(tag_obj){
        this.setState({selected_time_filter_chart_tags_object2: tag_obj})
    }

    get_upload_data_datapoints(upload_data){
        var data = []
        for(var i=0; i<upload_data.length; i++){
            const focused_item = upload_data[i]['hits']
            data.push(focused_item)

            if(i==upload_data.length-1){
                var diff = Date.now() - upload_data[i]['time']
                var count = Math.floor(diff/100);
                for(var t=0; t<diff; t+=count){
                    data.push(data[data.length-1]*0.999)      
                }
            }
            else{
                var diff = upload_data[i+1]['time'] - upload_data[i]['time']
                var count = Math.floor(diff/100);
                for(var t=0; t<diff; t+=count){
                    data.push(data[data.length-1]*0.999)      
                }
            }
        }

        // console.log('get_upload_data_datapoints', data)

        var xVal = 1, yVal = 0, original_y_val = 0;
        var dps = [];
        var noOfDps = 100;
        var largest = 0;
        var factor = Math.round(data.length/noOfDps) +1;
        for(var i = 0; i < noOfDps; i++) {
            if(i < 100 && data.length > 200 && true == false){
                var sum = 0
                var slice = data.slice(factor * xVal, factor * (xVal+1))
                for(var j = 0; j < slice.length; j++) {
                    sum += slice[j]
                }
                var result = isNaN(parseInt(sum / slice.length)) ? 0 : parseInt(sum / slice.length)
                original_y_val = result
                // yVal =  parseInt(bigInt(result).multiply(100).divide(largest))
                yVal = result
            }
            else{
                original_y_val = data[factor * xVal]
                // yVal = parseInt(bigInt(data[factor * xVal]).multiply(100).divide(largest))
                yVal = data[factor * xVal]
            }
            if(yVal > largest){
                largest = yVal
            }
            // console.log('get_upload_data_datapoints', factor, xVal, original_y_val)
            if(yVal != null){
                var indicator = original_y_val < 1000 ? original_y_val : number_with_commas(Math.round(original_y_val))+' '+this.props.app_state.loc['2509bj']/* requests */
                if(i%(Math.round(noOfDps/3)) == 0 && i != 0 && yVal != 0){
                    dps.push({x: xVal,y: yVal, indexLabel:""+indicator});//
                }else{
                    dps.push({x: xVal, y: yVal});//
                }
                xVal++;
            } 
        }

        const chart_starting_time = upload_data.length == 0 ? Date.now()-(1000*60*60*24) : upload_data[0]['time']
        const chart_ending_time = Date.now()

        return { dps, largest, starting_time: chart_starting_time, ending_time: chart_ending_time }
    }
















    render_small_empty_object(){
        return(
            <div style={{height:60, width:'100%', 'background-color': this.props.theme['card_background_color'], 'border-radius': '15px','padding':'10px 0px 10px 10px', 'display': 'flex', 'align-items':'center','justify-content':'center'}}>
                <div style={{'margin':'10px 20px 10px 0px'}}>
                    <img alt="" src={this.props.app_state.theme['letter']} style={{height:30 ,width:'auto'}} />
                </div>
            </div>
        );
    }

    render_small_skeleton_object(){
        const styles = {
            container: {
                position: 'relative',
                width: '100%',
                height: 60,
                borderRadius: '15px',
                overflow: 'hidden',
            },
            skeletonBox: {
                width: '100%',
                height: '100%',
                borderRadius: '15px',
            },
            centerImage: {
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 'auto',
                height: 30,
                objectFit: 'contain',
                opacity: 0.9,
            },
        };
        return(
            <div>
                <SkeletonTheme baseColor={this.props.theme['loading_base_color']} highlightColor={this.props.theme['loading_highlight_color']}>
                    <div style={styles.container}>
                        <Skeleton style={styles.skeletonBox} />
                        <img src={this.props.app_state.theme['letter']} alt="" style={styles.centerImage} />
                    </div>
                </SkeletonTheme>
            </div>
        )
    }

    render_skeleton_object(){
        const styles = {
            container: {
                position: 'relative',
                width: '100%',
                height: 160,
                borderRadius: '15px',
                overflow: 'hidden',
            },
            skeletonBox: {
                width: '100%',
                height: '100%',
                borderRadius: '15px',
            },
            centerImage: {
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 'auto',
                height: 60,
                objectFit: 'contain',
                opacity: 0.9,
            },
        };
        return(
            <div>
                <SkeletonTheme baseColor={this.props.theme['loading_base_color']} highlightColor={this.props.theme['loading_highlight_color']}>
                    <div style={styles.container}>
                        <Skeleton style={styles.skeletonBox} />
                        <img src={this.props.app_state.theme['letter']} alt="" style={styles.centerImage} />
                    </div>
                </SkeletonTheme>
            </div>
        )
    }

    truncate(source, size) {
        return source.length > size ? source.slice(0, size - 1) + "…" : source;
    }

    render_empty_horizontal_list_item(){
        var background_color = this.props.theme['view_group_card_item_background']
        return(
        <div>
            <div style={{height:57, width:85, 'background-color': background_color, 'border-radius': '8px','padding':'10px','display': 'flex', 'align-items':'center','justify-content':'center'}}>
            <div style={{'margin':'0px 0px 0px 0px'}}>
                <img src={this.props.app_state.theme['letter']} style={{height:20 ,width:'auto'}} />
            </div>
            </div>
        </div>
        )
    }

    render_empty_object(){
        var background_color = this.props.theme['card_background_color']
        return(
                <div style={{height:160, width:'100%', 'background-color': background_color, 'border-radius': '15px','padding':'10px 0px 0px 10px','display': 'flex', 'align-items':'center','justify-content':'center'}}>
                    <div style={{'margin':'10px 20px 0px 0px'}}>
                        <img src={this.props.app_state.theme['letter']} style={{height:60 ,width:'auto'}} />
                        <p style={{'display': 'flex', 'align-items':'center','justify-content':'center', 'padding':'5px 0px 0px 7px', 'color': 'gray'}}></p>
                    </div>
                </div>
            );
    }

    get_all_sorted_objects_mappings(object){
        var all_objects = {}
        for(var i=0; i<this.props.app_state.e5s['data'].length; i++){
            var e5 = this.props.app_state.e5s['data'][i]
            var e5_objects = object[e5]
            var all_objects_clone = structuredClone(all_objects)
            all_objects = { ...all_objects_clone, ...e5_objects}
        }

        return all_objects
    }

    get_all_sorted_objects(object){
        var all_objects = []
        for(var i=0; i<this.props.app_state.e5s['data'].length; i++){
            var e5 = this.props.app_state.e5s['data'][i]
            var e5_objects = object[e5]
            if(e5_objects != null){
                all_objects = all_objects.concat(e5_objects)
            }
        }

        return this.sortByAttributeDescending(all_objects, 'timestamp')
    }

    sortByAttributeDescending(array, attribute) {
        return array.sort((a, b) => {
            if (a[attribute] < b[attribute]) {
            return 1;
            }
            if (a[attribute] > b[attribute]) {
            return -1;
            }
            return 0;
        });
    }

    get_selected_item(object, option){
        var selected_item = object[option][2][0]
        var picked_item = object[option][1][selected_item];
        return picked_item
    }

    render_empty_views(size){
        var items = []
        for(var i=0; i<size; i++){
            items.push(i)
        }
        
        return(
            <div>
                <ul style={{ 'padding': '0px 0px 0px 0px', 'list-style':'none'}}>
                    {items.map((item, index) => (
                        <li style={{'padding': '2px'}}>
                            <div style={{height:60, width:'100%', 'background-color': this.props.theme['card_background_color'], 'border-radius': '15px','padding':'10px 0px 10px 10px','display': 'flex', 'align-items':'center','justify-content':'center'}}>
                                <div style={{'margin':'10px 20px 10px 0px'}}>
                                    <img alt="" src={this.props.app_state.theme['letter']} style={{height:30 ,width:'auto'}} />
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        )
    }

    /* renders the specific element in the post or detail object */
    render_detail_item(item_id, object_data){
        var uploaded_data = {}
        if(item_id == '8' || item_id == '7' || item_id == '8'|| item_id == '9' || item_id == '11' || item_id == '12' || item_id == '2')uploaded_data = this.props.app_state.uploaded_data
        return(
        <div>
            <ViewGroups token_name_thumbnail_directory={this.props.app_state?.token_name_thumbnail_directory} e5s={this.props.app_state?.e5s} show_view_iframe_link_bottomsheet={this.props.show_view_iframe_link_bottomsheet.bind(this)} uploaded_data={uploaded_data} graph_type={this.props.app_state.graph_type} font={this.props.app_state.font} item_id={item_id} object_data={object_data} theme={this.props.theme} width={this.props.app_state.width} />
        </div>
        )
    }

    format_account_balance_figure(amount){
        if(amount == null){
            amount = 0;
        }
        if(amount < 1_000_000_000){
            return number_with_commas(amount.toString())
        }else{
            var power = amount.toLocaleString('fullwide', {useGrouping:false}).length - 9
            return number_with_commas(amount.toLocaleString('fullwide', {useGrouping:false}).substring(0, 9)) +'e'+power
        }
        
    }

    calculate_bar_width(num){
        if(num == null) return '0%'
        var last_two_digits = num.toString().slice(0, 1)+'0';
        if(num > 10){
            last_two_digits = num.toString().slice(0, 2);
        }
        return last_two_digits+'%'
    }

    format_power_figure(amount){
        if(amount == null){
            amount = 0;
        }
        if(amount < 1_000_000_000){
            return 'e0'
        }
        else{
            var power = amount.toLocaleString('fullwide', {useGrouping:false}).length - 9
            return 'e'+(power+1)
        }
    }

    /* gets a formatted time diffrence from now to a given time */
    get_time_difference(time){
        var number_date = Math.round(parseInt(time));
        var now = Math.round(new Date().getTime()/1000);

        var diff = now - number_date;
        return this.get_time_diff(diff)
    }

    get_time_diff(diff){
        if(diff < 60){//less than 1 min
            var num = parseInt(diff)
            var s = num > 1 ? 's': '';
            return num+ this.props.app_state.loc['29']
        }
        else if(diff < 60*60){//less than 1 hour
            var num = Math.floor(diff/(60));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['30'] 
        }
        else if(diff < 60*60*24){//less than 24 hours
            var num = Math.floor(diff/(60*60));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['31'] + s;
        }
        else if(diff < 60*60*24*7){//less than 7 days
            var num = Math.floor(diff/(60*60*24));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['32'] + s;
        }
        else if(diff < 60*60*24*7*53){//less than 1 year
            var num = Math.floor(diff/(60*60*24*7));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['33'] + s;
        }
        else {//more than a year
            var num = Math.floor(diff/(60*60*24*7*53));
            var s = num > 1 ? 's': '';
            return num + this.props.app_state.loc['34'] + s;
        }
    }

    format_proportion(proportion){
        return ((proportion/10**18) * 100)+'%';
    }

    get_number_width(number){
        if(number == null) return '0%'
        var last_two_digits = number.toString().slice(0, 1)+'0';
        if(number > 10){
            last_two_digits = number.toString().slice(0, 2);
        }
        return last_two_digits+'%'
    }

    format_account_balance_figure_minimized(amount){
        if(amount == null){
            amount = 0;
        }
        if(amount < 1_000_000){
            return number_with_commas(amount.toString())
        }else{
            var power = amount.toString().length - 6
            return number_with_commas(amount.toString().substring(0, 6)) +'e'+power
        }
        
    }


}




export default ViewTagTelemetry;