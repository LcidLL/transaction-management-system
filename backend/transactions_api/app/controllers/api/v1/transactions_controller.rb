require 'csv'

class Api::V1::TransactionsController < ApplicationController

    # GET api/v1/transactions
    def index
        csv_file = Rails.root.join('transactions.csv')
        
        unless File.exist?(csv_file)
            render json: []
            return
        end

        transactions = []
        CSV.foreach(csv_file, headers: true) do |row|
            transactions << row.to_h
        end

        render json: transactions
    end

    # POST api/v1/transactions
    def create
        csv_file = Rails.root.join('transactions.csv')

        transaction_data = {
            'Transaction Date' => params[:transaction_date],
            'Account Number' => params[:account_number],
            'Account Holder Name' => params[:account_holder_name],
            'Amount' => params[:amount],
            'Status' => ['Pending', 'Settled', 'Failed'].sample
        }

        transactions = []
        if File.exist?(csv_file)
            CSV.foreach(csv_file, headers: true) do |row|
                transactions << row.to_h
            end
        end

        transactions << transaction_data
        
        CSV.open(csv_file, 'w') do |csv|
            csv << transaction_data.keys
            transactions.each do |transaction|
                csv << [
                    transaction['Transaction Date'],
                    transaction['Account Number'],
                    transaction['Account Holder Name'],
                    transaction['Amount'],
                    transaction['Status']
                ]
            end
        end

        render json: transaction_data, status: :created
    end
end